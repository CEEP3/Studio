// Activité du studio en temps réel, pour le QG (sans dépendance, Node 20+).
//
// Un seul programme interroge GitHub pour tout le monde, au lieu de chaque navigateur : avec la clé en lecture seule
// du serveur (GITHUB_TOKEN, 5 000 demandes par heure, et les réponses « rien de neuf » ne comptent pas), il vérifie
// les dépôts toutes les 20 secondes. Le QG lit le résultat sur /activite.json toutes les 15 secondes.
// Sans clé (préversions), il ralentit à une vérification toutes les 20 minutes, pour rester sous 60 demandes par heure.
//
// Seuls les dépôts PUBLICS sont lus : un dépôt privé n'apparaît jamais, même si la clé permet de le voir.
'use strict';

import http from 'node:http';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const COMPTE = 'CEEP3';
const STUDIO = 'studio';
const JETON = (process.env.GITHUB_TOKEN || '').trim();
const PAUSE_MS = JETON ? 20000 : 20 * 60000;
const PORT = 9000;

// ---------------------------------------------------------------- Appels à GitHub (avec ETag)
const cache = new Map(); // chemin → { etag, corps }
let pauseJusqua = 0;

async function github(chemin) {
  const c = cache.get(chemin);
  const entetes = { Accept: 'application/vnd.github+json', 'User-Agent': 'qg-du-studio' };
  if (JETON) entetes.Authorization = 'Bearer ' + JETON;
  if (c?.etag) entetes['If-None-Match'] = c.etag;
  const rep = await fetch('https://api.github.com' + chemin, { headers: entetes, signal: AbortSignal.timeout(15000) });
  if (rep.status === 304 && c) return c.corps;
  if (rep.status === 403 || rep.status === 429) {
    const reset = +rep.headers.get('x-ratelimit-reset') * 1000;
    pauseJusqua = reset > Date.now() ? reset : Date.now() + 10 * 60000;
    throw new Error('limite GitHub atteinte');
  }
  if (!rep.ok) { const e = new Error(`GitHub ${rep.status}`); e.status = rep.status; throw e; }
  const corps = await rep.json();
  cache.set(chemin, { etag: rep.headers.get('etag'), corps });
  return corps;
}

// Un dépôt est-il public ? Vérifié une fois par heure. Privé, introuvable ou en doute : on ne le montre pas.
const visibilite = new Map(); // dépôt → { t, public }
async function estPublic(depot) {
  const v = visibilite.get(depot);
  if (v && Date.now() - v.t < 3600000) return v.public;
  let pub = false;
  try { pub = (await github(`/repos/${COMPTE}/${depot}`)).private === false; }
  catch (e) { if (e.status !== 404) throw e; }
  visibilite.set(depot, { t: Date.now(), public: pub });
  return pub;
}

// La liste des dépôts vient du catalogue (data.json, préparé à la construction du QG).
function depots() {
  try {
    const d = JSON.parse(readFileSync('/srv/data.json', 'utf8'));
    return [...new Set([STUDIO, ...d.projets.map((p) => (p.depot || '').split('/')[1]).filter(Boolean)])];
  } catch { return [STUDIO]; }
}

// On ne garde que ce que le QG affiche.
const miniCommit = (c) => ({
  sha: c.sha, html_url: c.html_url,
  commit: { message: c.commit.message, author: { name: c.commit.author?.name, date: c.commit.author?.date }, committer: { date: c.commit.committer?.date } },
  author: c.author ? { login: c.author.login } : null,
});
const miniIssue = (i) => ({
  title: i.title, html_url: i.html_url, state: i.state, created_at: i.created_at,
  labels: (i.labels || []).map((l) => ({ name: l.name })), pull_request: i.pull_request ? true : undefined,
});

// ---------------------------------------------------------------- Le tour de vérification
let resultat = null; // { corps, etag }
let dernier = { commits: {}, issues: [] };

async function tour() {
  if (Date.now() < pauseJusqua) return;
  const commits = {};
  let erreur = null;
  for (const d of depots()) {
    try {
      if (!(await estPublic(d))) continue;
      commits[d] = ((await github(`/repos/${COMPTE}/${d}/commits?per_page=20`)) || []).map(miniCommit);
    } catch (e) {
      erreur = e.message;
      if (dernier.commits[d]) commits[d] = dernier.commits[d];
    }
  }
  let issues = dernier.issues;
  try { issues = ((await github(`/repos/${COMPTE}/${STUDIO}/issues?state=all&per_page=50`)) || []).map(miniIssue); }
  catch (e) { erreur = erreur || e.message; }
  dernier = { commits, issues };

  const contenu = JSON.stringify({ commits, issues, erreur });
  const etag = '"' + createHash('sha1').update(contenu).digest('base64url') + '"';
  if (etag !== resultat?.etag) {
    resultat = { etag, corps: JSON.stringify({ change_le: new Date().toISOString(), commits, issues, erreur }) };
  }
}

async function boucle() {
  try { await tour(); } catch (e) { console.error('Activité :', e.message); }
  setTimeout(boucle, PAUSE_MS);
}

// ---------------------------------------------------------------- Le petit serveur
http.createServer((req, res) => {
  if (!req.url.startsWith('/activite.json')) { res.writeHead(404).end(); return; }
  if (!resultat) { res.writeHead(503, { 'Retry-After': '10' }).end(); return; }
  const entetes = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-cache', ETag: resultat.etag };
  if (req.headers['if-none-match'] === resultat.etag) { res.writeHead(304, entetes).end(); return; }
  res.writeHead(200, entetes).end(resultat.corps);
}).listen(PORT, '127.0.0.1', () => {
  console.log(`Activité du studio : port ${PORT}, ${JETON ? 'avec clé, toutes les 20 s' : 'sans clé, toutes les 20 min'}`);
});

boucle();
