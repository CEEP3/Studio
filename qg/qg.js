// QG du studio : bureaux en pixel art animés, tableau des propositions, salle des jeux, fil d'activité et
// boîte à idées. Sans dépendance. Les données viennent de data.json (généré à chaque mise à jour du studio)
// et de l'activité en temps réel préparée par le serveur du QG (activite.json, lue toutes les 15 secondes). Si elle
// manque (préversion, panne), le QG lit lui-même l'API publique de GitHub toutes les 2 minutes, avec cache et ETag.
'use strict';

const COMPTE = 'CEEP3';
const DEPOT_STUDIO = 'studio';
const RAFRAICHIR_MS = 120000; // lecture directe de GitHub (secours)
const DIRECT_MS = 15000; // lecture de l'activité préparée par le serveur
const W = 384, H = 216;

// ---------------------------------------------------------------- L'équipe
const ROLES = [
  { id: 'patron', nom: 'Le patron', emoji: '🎩', chemise: '#3b3f6b', cheveux: '#2a1d14', peau: '#f1c7a0', mur: '#3a3350', col: 0, rang: 0 },
  { id: 'concepteur', nom: 'Le concepteur', emoji: '🎲', chemise: '#c9623f', cheveux: '#6b3b1f', peau: '#e0a77c', mur: '#2f3d4f', col: 1, rang: 0 },
  { id: 'design', nom: 'La designer', emoji: '🎨', chemise: '#8a5cc9', cheveux: '#d8473f', peau: '#f5d2b3', mur: '#4a3247', col: 2, rang: 0 },
  { id: 'communication', nom: 'La communication', emoji: '📣', chemise: '#2f9c8f', cheveux: '#1a1a1a', peau: '#a86f4c', mur: '#2c4443', col: 3, rang: 0 },
  { id: 'logique', nom: 'Le développeur', emoji: '⌨️', chemise: '#2f6fb0', cheveux: '#3b2a1a', peau: '#f0c39b', mur: '#25304a', col: 0, rang: 1 },
  { id: 'son', nom: 'Le compositeur', emoji: '🎵', chemise: '#b0477a', cheveux: '#e8d27a', peau: '#f3cfae', mur: '#3d2a44', col: 1, rang: 1 },
  { id: 'testeur', nom: 'La testeuse', emoji: '🧪', chemise: '#5c9a3a', cheveux: '#4a2c6b', peau: '#c98d64', mur: '#2b3b2d', col: 2, rang: 1 },
];
const PAR_ID = Object.fromEntries(ROLES.map((r) => [r.id, r]));
const SALLE = { col: 3, rang: 1 };

const piece = (col, rang) => ({ x: col * 96, y: rang ? 112 : 14, w: 96, h: 90 });

// ---------------------------------------------------------------- État
const etat = {
  data: { projets: [], propositions: [], annonces: [] },
  commits: [], // { depot, sha, message, date, role, humain, url }
  issues: [],
  erreur: null,
  derniereMaj: null,
};

// ---------------------------------------------------------------- Outils
const $ = (s) => document.querySelector(s);
const el = (tag, attrs = {}, ...enfants) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') n.className = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (v !== undefined && v !== null) n.setAttribute(k, v);
  }
  for (const e of enfants.flat()) if (e !== null && e !== undefined) n.append(e);
  return n;
};
const stocker = {
  lire(k) { try { return JSON.parse(localStorage.getItem('qg:' + k)); } catch { return null; } },
  ecrire(k, v) { try { localStorage.setItem('qg:' + k, JSON.stringify(v)); } catch { /* stockage plein ou interdit */ } },
};
function ilYa(date) {
  const s = Math.max(0, (Date.now() - new Date(date).getTime()) / 1000);
  if (s < 60) return 'à l\'instant';
  if (s < 3600) return `il y a ${Math.floor(s / 60)} min`;
  if (s < 86400) return `il y a ${Math.floor(s / 3600)} h`;
  const j = Math.floor(s / 86400);
  return j === 1 ? 'hier' : `il y a ${j} jours`;
}
const heureParis = () => {
  const p = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
  const h = +p.find((x) => x.type === 'hour').value, m = +p.find((x) => x.type === 'minute').value;
  return h + m / 60;
};

// Appel à l'API GitHub avec ETag : une réponse 304 ne compte pas dans la limite de 60 requêtes par heure.
let pauseJusqua = 0;
async function github(chemin) {
  const cle = 'gh:' + chemin;
  const cache = stocker.lire(cle);
  if (cache?.prive && Date.now() - cache.prive < 86400000) { const e = new Error('privé'); e.prive = true; throw e; }
  if (Date.now() < pauseJusqua) return cache?.corps ?? null;
  const entetes = { Accept: 'application/vnd.github+json' };
  if (cache?.etag) entetes['If-None-Match'] = cache.etag;
  const rep = await fetch('https://api.github.com' + chemin, { headers: entetes });
  if (rep.status === 304) return cache.corps;
  // Dépôt privé (ou renommé) : l'API publique répond 404. Ce n'est pas une panne, on le passe sans rien afficher.
  if (rep.status === 404) {
    stocker.ecrire(cle, { prive: Date.now() }); // on ne redemande qu'une fois par jour
    const e = new Error('privé'); e.prive = true; throw e;
  }
  if (rep.status === 403 || rep.status === 429) {
    const reset = +rep.headers.get('x-ratelimit-reset') * 1000;
    pauseJusqua = reset > Date.now() ? reset : Date.now() + 10 * 60000;
    throw new Error('limite GitHub atteinte, reprise ' + ilYa(new Date(Date.now() - (pauseJusqua - Date.now()))).replace('il y a', 'dans'));
  }
  if (!rep.ok) throw new Error(`GitHub ${rep.status}`);
  const corps = await rep.json();
  stocker.ecrire(cle, { etag: rep.headers.get('etag'), corps });
  return corps;
}

// À quel rôle attribuer un commit ?
const RE_ROLE = /^\s*\[(patron|concepteur|design|logique|son|testeur|communication)\]\s*/i;
function analyserCommit(depot, c) {
  const message = c.commit.message;
  const premiere = message.split('\n')[0];
  const auteur = (c.commit.author?.name || '') + ' ' + (c.author?.login || '');
  const parClaude = /claude/i.test(auteur) || /co-authored-by:\s*claude/i.test(message);
  const robot = /github-actions|\[bot\]/i.test(auteur);
  let role = (premiere.match(RE_ROLE) || [])[1]?.toLowerCase();
  if (!role && (robot || /^discord\b/i.test(premiere))) role = 'communication';
  if (!role && parClaude) role = depot === DEPOT_STUDIO ? 'patron' : 'logique';
  return {
    depot, sha: c.sha, date: c.commit.author?.date || c.commit.committer?.date,
    message: premiere.replace(RE_ROLE, ''), role: role || null, humain: !role, url: c.html_url,
  };
}

// ---------------------------------------------------------------- Chargement
async function chargerData() {
  try {
    const rep = await fetch('data.json', { cache: 'no-cache' });
    if (rep.ok) etat.data = await rep.json();
  } catch { /* on garde l'ancien */ }
}

async function chargerDirect() {
  const depots = [DEPOT_STUDIO, ...etat.data.projets.map((p) => p.depot.split('/')[1]).filter(Boolean)];
  const commits = [];
  let erreur = null;
  for (const d of [...new Set(depots)]) {
    try {
      const liste = await github(`/repos/${COMPTE}/${d}/commits?per_page=20`);
      for (const c of liste || []) commits.push(analyserCommit(d, c));
    } catch (e) { if (!e.prive) erreur = e.message; }
  }
  try {
    etat.issues = (await github(`/repos/${COMPTE}/${DEPOT_STUDIO}/issues?state=all&per_page=50`)) || [];
  } catch (e) { erreur = erreur || e.message; }
  if (commits.length) etat.commits = commits.sort((a, b) => new Date(b.date) - new Date(a.date));
  etat.erreur = erreur;
  etat.derniereMaj = new Date();
}

// L'activité préparée par le serveur du QG : un seul fichier, tous les dépôts publics, à jour à 20 secondes près.
let etagServeur = null;
async function chargerServeur() {
  const entetes = etagServeur ? { 'If-None-Match': etagServeur } : {};
  const rep = await fetch('activite.json', { cache: 'no-store', headers: entetes });
  if (rep.status === 304) { etat.derniereMaj = new Date(); return; }
  if (!rep.ok) throw new Error('activité ' + rep.status);
  const a = await rep.json();
  const commits = [];
  for (const [depot, liste] of Object.entries(a.commits || {})) for (const c of liste) commits.push(analyserCommit(depot, c));
  etat.commits = commits.sort((x, y) => new Date(y.date) - new Date(x.date));
  etat.issues = a.issues || [];
  etat.erreur = a.erreur || null;
  etat.derniereMaj = new Date();
  etagServeur = rep.headers.get('etag');
}

let parServeur = true;
let signature = '';
async function rafraichir() {
  await chargerData();
  try { await chargerServeur(); parServeur = true; }
  catch { parServeur = false; await chargerDirect(); }
  // On ne redessine que si quelque chose a changé : la page ne clignote pas toutes les 15 secondes.
  const sig = [etat.data.genere_le, etat.erreur, etat.issues.length, ...etat.commits.slice(0, 40).map((c) => c.sha)].join('|');
  if (sig !== signature) { signature = sig; rendreTout(); } else rendreEtatDirect();
}

let prochain = null;
async function tourner() {
  clearTimeout(prochain);
  if (!document.hidden) { try { await rafraichir(); } catch { /* on réessaie au prochain tour */ } }
  prochain = setTimeout(tourner, parServeur ? DIRECT_MS : RAFRAICHIR_MS);
}

// ---------------------------------------------------------------- Activité des rôles
function activiteRole(id) {
  const liste = etat.commits.filter((c) => c.role === id);
  const dernier = liste[0];
  const age = dernier ? (Date.now() - new Date(dernier.date)) / 60000 : Infinity;
  const mode = age < 45 ? 'travail' : age < 60 * 24 ? 'eveil' : 'dodo';
  return { liste, dernier, mode };
}
const nomProjet = (depot) => {
  if (depot === DEPOT_STUDIO) return 'le studio';
  return etat.data.projets.find((p) => p.depot.endsWith('/' + depot))?.nom || depot;
};
const texteStatut = (a) => {
  if (!a.dernier) return 'Pas encore de travail enregistré.';
  const verbe = a.mode === 'travail' ? 'Au travail' : a.mode === 'eveil' ? 'En pause' : 'Au repos';
  return `${verbe} · ${ilYa(a.dernier.date)} sur ${nomProjet(a.dernier.depot)}`;
};

// ---------------------------------------------------------------- Dessin
const toile = $('#toile');
const ctx = toile.getContext('2d');
const r = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
const animer = !matchMedia('(prefers-reduced-motion: reduce)').matches;

function couleurCiel(h) {
  if (h < 6 || h >= 22) return ['#0d1030', '#1a1f4a'];
  if (h < 8) return ['#e88a5c', '#6a6fb8'];
  if (h < 18) return ['#7ec3f0', '#bfe4fa'];
  if (h < 20) return ['#f0a35c', '#8f6fb8'];
  return ['#2a2f6a', '#5a4f8a'];
}
const nuit = (h) => h < 7 || h >= 20;

function dessinerFenetre(x, y, t, h) {
  const [c1, c2] = couleurCiel(h);
  r(x - 1, y - 1, 24, 20, '#1a1626');
  r(x, y, 22, 9, c1); r(x, y + 9, 22, 9, c2);
  if (nuit(h)) {
    for (let i = 0; i < 4; i++) r(x + ((i * 7 + 3) % 21), y + ((i * 5 + 2) % 9), 1, 1, (t / 500 + i) % 3 < 2 ? '#fff' : '#8888aa');
    r(x + 16, y + 3, 3, 3, '#f4f0d0');
  } else {
    r(x + 16, y + 3, 4, 4, '#ffe68a');
    const nx = (t / 400 + x) % 30 - 6;
    r(x + nx, y + 11, 7, 2, '#ffffffcc'); r(x + nx + 2, y + 10, 4, 1, '#ffffffcc');
  }
  r(x + 10, y, 2, 18, '#1a1626'); r(x, y + 8, 22, 2, '#1a1626');
}

function dessinerPersonnage(role, x, y, t, mode) {
  // Chaise
  r(x - 2, y + 20, 12, 3, '#3a2a22'); r(x - 2, y + 6, 3, 16, '#3a2a22'); r(x + 3, y + 23, 2, 6, '#2a1d18');
  if (mode === 'dodo') {
    // Tête posée sur le bureau
    r(x + 1, y + 10, 9, 11, role.chemise);
    r(x + 8, y + 11, 7, 6, role.peau); r(x + 8, y + 10, 7, 3, role.cheveux);
    r(x + 9, y + 17, 9, 3, role.chemise);
    if (animer) {
      for (let i = 0; i < 3; i++) {
        const p = ((t / 900 + i / 3) % 1);
        ctx.globalAlpha = 1 - p;
        ctx.fillStyle = '#e8e4ff';
        ctx.font = `${6 + i * 2}px monospace`;
        ctx.fillText('z', x + 14 + p * 8 + i * 2, y + 8 - p * 16);
        ctx.globalAlpha = 1;
      }
    }
    return;
  }
  const respire = animer && mode === 'eveil' ? Math.round(Math.sin(t / 700)) : 0;
  // Corps
  r(x + 1, y + 8 + respire, 9, 13 - respire, role.chemise);
  // Tête
  r(x + 2, y + respire, 8, 8, role.peau);
  r(x + 2, y - 1 + respire, 8, 3, role.cheveux); r(x + 1, y + respire, 2, 5, role.cheveux);
  const cligne = animer && (t % 3800) < 140;
  r(x + 8, y + 3 + respire, 1, cligne ? 1 : 2, '#1b1830');
  // Bras vers le clavier
  const tape = mode === 'travail' && animer ? (Math.floor(t / 120) % 2) : 0;
  r(x + 9, y + 13 + respire, 7, 3, role.chemise);
  r(x + 16, y + 13 + respire - tape, 3, 2, role.peau);
  // Jambes
  r(x + 6, y + 20, 8, 3, '#2a2840'); r(x + 12, y + 23, 3, 6, '#2a2840');
}

function dessinerEcran(x, y, t, mode, teinte) {
  r(x, y, 18, 13, '#1b1830'); r(x + 7, y + 13, 4, 2, '#1b1830'); r(x + 4, y + 15, 10, 1, '#1b1830');
  const allume = mode !== 'dodo';
  r(x + 1, y + 1, 16, 11, allume ? '#10202c' : '#0b0b12');
  if (!allume) return;
  if (mode === 'travail') {
    const decal = animer ? Math.floor(t / 180) : 0;
    for (let i = 0; i < 5; i++) {
      const l = ((i * 7 + decal * 3) % 11) + 3;
      r(x + 2, y + 2 + i * 2, l, 1, i % 2 ? teinte : '#7fe0a0');
    }
  } else {
    r(x + 2, y + 2, 12, 1, '#335'); r(x + 2, y + 4, 8, 1, '#335');
  }
}

const ACCESSOIRES = {
  patron(x, y, t) {
    // Plante et graphique encadré
    r(x + 6, y + 58, 8, 8, '#8a4b2a'); r(x + 5, y + 50, 4, 8, '#3f9a4c'); r(x + 9, y + 47, 4, 11, '#56b866'); r(x + 12, y + 52, 3, 6, '#3f9a4c');
    r(x + 66, y + 14, 20, 16, '#e8e2cf'); r(x + 65, y + 13, 22, 1, '#6b4a2a'); r(x + 65, y + 30, 22, 1, '#6b4a2a');
    [4, 7, 6, 10, 12].forEach((v, i) => r(x + 68 + i * 4, y + 28 - v, 3, v, i === 4 ? '#e8664f' : '#6aa8e8'));
  },
  concepteur(x, y, t) {
    // Tableau blanc avec règles et flèches
    r(x + 60, y + 10, 30, 22, '#f4f4f0'); r(x + 59, y + 9, 32, 1, '#888'); r(x + 59, y + 32, 32, 2, '#888');
    r(x + 63, y + 14, 8, 1, '#3060c0'); r(x + 63, y + 18, 12, 1, '#3060c0'); r(x + 63, y + 22, 6, 1, '#c03030');
    r(x + 78, y + 14, 6, 6, '#e8b04b'); r(x + 80, y + 24, 7, 1, '#3a3'); r(x + 86, y + 23, 1, 3, '#3a3');
    // Dés sur le bureau
    r(x + 82, y + 54, 4, 4, '#fff'); r(x + 83, y + 55, 1, 1, '#c03030'); r(x + 84, y + 56, 1, 1, '#c03030');
  },
  design(x, y, t) {
    // Chevalet avec une toile qui change de couleur
    const couleurs = ['#e8664f', '#f2b84b', '#6cc98a', '#6aa8e8', '#b48ae8'];
    r(x + 8, y + 30, 2, 40, '#7a5230'); r(x + 18, y + 30, 2, 40, '#7a5230');
    r(x + 4, y + 26, 20, 18, '#fff');
    for (let i = 0; i < 4; i++) r(x + 6 + i * 4, y + 30 + (i % 2) * 5, 4, 8, couleurs[(i + Math.floor(t / 2500)) % 5]);
    r(x + 66, y + 12, 18, 14, '#2a2640'); r(x + 68, y + 14, 6, 10, '#e8664f'); r(x + 76, y + 18, 6, 6, '#6aa8e8');
  },
  communication(x, y, t) {
    // Affiche mégaphone et bulles qui partent
    r(x + 62, y + 10, 24, 20, '#f2b84b'); r(x + 66, y + 17, 6, 6, '#1b1830'); r(x + 72, y + 15, 8, 10, '#1b1830');
    if (animer) {
      const p = (t / 1600) % 1;
      ctx.globalAlpha = 1 - p;
      r(x + 26, y + 30 - p * 20, 8, 5, '#6aa8e8'); r(x + 28, y + 35 - p * 20, 2, 2, '#6aa8e8');
      ctx.globalAlpha = 1;
    }
    r(x + 80, y + 53, 5, 5, '#ddd'); r(x + 81, y + 54, 3, 3, '#2f9c8f');
  },
  logique(x, y, t) {
    // Baie de serveurs qui clignote
    r(x + 6, y + 30, 16, 40, '#22222e');
    for (let i = 0; i < 5; i++) {
      r(x + 8, y + 33 + i * 7, 12, 5, '#30303f');
      r(x + 9, y + 35 + i * 7, 2, 1, (Math.floor(t / 300) + i) % 3 ? '#6cc98a' : '#1d3a28');
      r(x + 13, y + 35 + i * 7, 2, 1, (Math.floor(t / 450) + i) % 4 ? '#f2b84b' : '#3a3020');
    }
    r(x + 66, y + 12, 20, 14, '#1b1830'); r(x + 68, y + 14, 16, 1, '#7fe0a0'); r(x + 68, y + 17, 10, 1, '#6aa8e8'); r(x + 68, y + 20, 13, 1, '#7fe0a0');
  },
  son(x, y, t) {
    // Enceinte qui vibre et notes
    const v = animer ? Math.floor(t / 200) % 2 : 0;
    r(x + 6, y + 44, 14, 26, '#22222e'); r(x + 9 - v, y + 48 - v, 8 + v * 2, 8 + v * 2, '#555'); r(x + 10, y + 60, 6, 6, '#555');
    r(x + 62, y + 14, 26, 10, '#f4f4f0');
    for (let i = 0; i < 6; i++) r(x + 63 + i * 4, y + 15, 3, 8, '#fff'), i % 2 || r(x + 65 + i * 4, y + 15, 2, 5, '#1b1830');
    if (animer) {
      const p = (t / 1400) % 1;
      ctx.globalAlpha = 1 - p;
      r(x + 24, y + 40 - p * 18, 2, 5, '#f2b84b'); r(x + 25, y + 40 - p * 18, 3, 1, '#f2b84b'); r(x + 22, y + 44 - p * 18, 3, 2, '#f2b84b');
      ctx.globalAlpha = 1;
    }
  },
  testeur(x, y, t) {
    // Bocal à bugs et manette
    r(x + 6, y + 50, 14, 16, '#a8d8e8aa'); r(x + 5, y + 48, 16, 3, '#7a5230');
    for (let i = 0; i < 3; i++) {
      const bx = x + 8 + ((Math.floor(t / 400) + i * 3) % 9), by = y + 53 + i * 4;
      r(bx, by, 2, 2, '#3a2a1a'); r(bx - 1, by, 1, 1, '#3a2a1a'); r(bx + 2, by, 1, 1, '#3a2a1a');
    }
    r(x + 64, y + 12, 22, 16, '#2b3b2d'); r(x + 66, y + 15, 3, 3, '#6cc98a'); r(x + 66, y + 20, 18, 1, '#6cc98a'); r(x + 66, y + 23, 12, 1, '#e8664f');
    r(x + 80, y + 54, 7, 4, '#333'); r(x + 81, y + 55, 1, 1, '#e8664f'); r(x + 85, y + 55, 1, 1, '#6aa8e8');
  },
};
const TEINTES = { patron: '#f2b84b', concepteur: '#e8b04b', design: '#d08ae8', communication: '#6ad8e8', logique: '#6aa8e8', son: '#e88ab4', testeur: '#e8664f' };

function dessinerPiece(role, t, h) {
  const p = piece(role.col, role.rang);
  const a = activiteRole(role.id);
  r(p.x, p.y, p.w, p.h, role.mur);
  // Lumière de la pièce la nuit si quelqu'un travaille
  r(p.x, p.y, p.w, 2, '#0002');
  dessinerFenetre(p.x + 30, p.y + 10, t, h);
  // Sol
  r(p.x, p.y + 70, p.w, 20, '#6b4a33');
  for (let i = 0; i < 6; i++) r(p.x + i * 16 + ((role.rang * 8) % 16), p.y + 70, 1, 20, '#5a3d2a');
  r(p.x, p.y + 69, p.w, 2, '#2a1d18');
  ACCESSOIRES[role.id](p.x, p.y, t);
  // Bureau
  r(p.x + 44, p.y + 58, 40, 4, '#8a5a3a'); r(p.x + 46, p.y + 62, 3, 8, '#5a3a24'); r(p.x + 79, p.y + 62, 3, 8, '#5a3a24');
  dessinerEcran(p.x + 60, p.y + 43, t, a.mode, TEINTES[role.id]);
  r(p.x + 52, p.y + 56, 8, 2, '#ccc');
  dessinerPersonnage(role, p.x + 34, p.y + 37, t, a.mode);
  // Lumière chaude si au travail le soir
  if (a.mode === 'travail' && nuit(h)) { ctx.fillStyle = '#ffd88a18'; ctx.fillRect(p.x, p.y, p.w, p.h); }
  // Cloison
  r(p.x + p.w - 1, p.y, 1, p.h, '#0b0a12');
}

function dessinerSalle(t, h) {
  const p = piece(SALLE.col, SALLE.rang);
  r(p.x, p.y, p.w, p.h, '#1d1830');
  r(p.x, p.y + 70, p.w, 20, '#2a2244');
  for (let i = 0; i < 12; i++) r(p.x + i * 8, p.y + 70 + (i % 2) * 10, 8, 10, '#33295a');
  r(p.x, p.y + 69, p.w, 2, '#0b0a12');
  // Néon
  const allume = !animer || Math.floor(t / 1700) % 7 !== 0;
  r(p.x + 18, p.y + 8, 60, 9, '#0b0a12');
  ctx.fillStyle = allume ? '#ff7ad9' : '#5a2a4f'; ctx.font = '7px monospace';
  ctx.fillText('SALLE DES JEUX', p.x + 20, p.y + 15);
  // Bornes d'arcade, une par projet (max 4)
  const projets = etat.data.projets.slice(0, 4);
  const couleurs = ['#e8664f', '#6aa8e8', '#6cc98a', '#b48ae8'];
  projets.forEach((pr, i) => {
    const bx = p.x + 6 + i * 22;
    r(bx, p.y + 32, 16, 38, couleurs[i]); r(bx + 1, p.y + 30, 14, 4, '#1b1830');
    r(bx + 2, p.y + 36, 12, 10, '#0b0a12');
    const f = Math.floor(t / 250 + i * 3);
    r(bx + 3 + (f % 9), p.y + 38 + (f % 5), 2, 2, '#fff');
    r(bx + 3, p.y + 43, 10, 1, couleurs[(i + 1) % 4]);
    r(bx + 2, p.y + 50, 12, 4, '#1b1830'); r(bx + 4, p.y + 51, 2, 2, '#e8664f'); r(bx + 9, p.y + 51, 2, 2, '#f2b84b');
  });
  r(p.x + p.w - 1, p.y, 1, p.h, '#0b0a12');
}

function dessiner(t) {
  const h = heureParis();
  const [c1] = couleurCiel(h);
  r(0, 0, W, H, c1);
  // Façade, toit et rue
  r(0, 0, W, 14, '#2a2438');
  for (let i = 0; i < W; i += 8) r(i, 10, 6, 4, '#3a3350');
  r(0, 104, W, 8, '#2a2438');
  ROLES.forEach((role) => dessinerPiece(role, t, h));
  dessinerSalle(t, h);
  r(0, 202, W, 14, '#22202e'); r(0, 202, W, 1, '#0b0a12');
  for (let i = 0; i < W; i += 24) r(i + 4, 209, 12, 1, '#55506a');
}

function boucle(t) {
  dessiner(t);
  if (animer) requestAnimationFrame(boucle);
}

// ---------------------------------------------------------------- Calque cliquable (étiquettes, bulles)
function construireCalque() {
  const calque = $('#calque');
  calque.textContent = '';
  const pct = (v, total) => (v / total * 100) + '%';
  for (const role of ROLES) {
    const p = piece(role.col, role.rang);
    const a = activiteRole(role.id);
    calque.append(el('button', {
      class: 'zone-role', 'aria-label': `${role.nom} : ${texteStatut(a)}`,
      style: `left:${pct(p.x, W)};top:${pct(p.y, H)};width:${pct(p.w, W)};height:${pct(p.h, H)}`,
      onclick: () => ouvrirFiche(role),
    }));
    calque.append(el('div', { class: 'etiquette', style: `left:${pct(p.x + 48, W)};top:${pct(p.y + 77, H)}` }, `${role.emoji} ${role.nom}`));
    if (a.dernier && a.mode !== 'dodo') {
      const b = el('div', { class: 'bulle visible', style: `left:${pct(p.x + 48, W)};top:${pct(p.y + 34, H)}` },
        a.dernier.message.length > 70 ? a.dernier.message.slice(0, 68) + '…' : a.dernier.message);
      calque.append(b);
    }
  }
  const s = piece(SALLE.col, SALLE.rang);
  etat.data.projets.slice(0, 4).forEach((pr, i) => {
    calque.append(el('a', {
      class: 'borne', href: pr.lien, target: '_blank', rel: 'noopener', title: `Ouvrir ${pr.nom}`,
      style: `left:${pct(s.x + 14 + i * 22, W)};top:${pct(s.y + 72 + (i % 2) * 8, H)}`,
    }, nomCourt(pr.nom)));
  });
}

// « La Tablée » → « Tablée », « Survival Games : L'Arène » → « Survival » : un mot qui tient sur la borne.
function nomCourt(nom) {
  const mots = nom.split(/[ :]+/).filter(Boolean);
  return (/^(la|le|les)$/i.test(mots[0]) && mots[1] ? mots[1] : mots[0]) || nom;
}

function ouvrirFiche(role) {
  const a = activiteRole(role.id);
  const contenu = $('#fiche-contenu');
  contenu.textContent = '';
  contenu.append(
    el('h3', {}, `${role.emoji} ${role.nom}`),
    el('p', {}, texteStatut(a)),
    a.liste.length
      ? el('ul', {}, a.liste.slice(0, 6).map((c) => el('li', {},
        el('a', { href: c.url, target: '_blank', rel: 'noopener' }, c.message), ` — ${nomProjet(c.depot)}, ${ilYa(c.date)}`)))
      : el('p', {}, 'Rien pour l\'instant : son bureau attend la première mission.'),
  );
  $('#fiche-role').showModal();
}

function rendreEquipeTexte() {
  const ul = $('#equipe-texte');
  ul.textContent = '';
  for (const role of ROLES) {
    const a = activiteRole(role.id);
    ul.append(el('li', { onclick: () => ouvrirFiche(role), tabindex: '0', onkeydown: (e) => e.key === 'Enter' && ouvrirFiche(role) },
      el('span', { class: 'pastille ' + a.mode }), el('span', { class: 'nom' }, `${role.emoji} ${role.nom}`), ' ',
      el('span', { class: 'statut' }, texteStatut(a))));
  }
}

// ---------------------------------------------------------------- Tableau des propositions
function normaliserStatut(s) {
  const t = (s || '').toLowerCase();
  if (/refus/.test(t)) return 'refuse';
  if (/termin|fini|fait|réalis|realis/.test(t)) return 'fini';
  if (/en cours/.test(t)) return 'cours';
  if (/valid/.test(t)) return 'valide';
  return 'attente';
}

function propositionsFusionnees() {
  const depuisFichiers = etat.data.propositions.map((p) => ({
    titre: p.titre, jeu: p.jeu, date: p.date, pourquoi: p.pourquoi, statut: normaliserStatut(p.statut),
    url: `https://github.com/${COMPTE}/${DEPOT_STUDIO}/blob/main/propositions/${p.fichier}`,
    editer: `https://github.com/${COMPTE}/${DEPOT_STUDIO}/edit/main/propositions/${p.fichier}`,
  }));
  const depuisIssues = etat.issues
    .filter((i) => !i.pull_request && i.labels.some((l) => /proposition/i.test(l.name)))
    .map((i) => {
      const noms = i.labels.map((l) => l.name.toLowerCase());
      let statut = 'attente';
      if (noms.some((n) => n.includes('refus'))) statut = 'refuse';
      else if (i.state === 'closed') statut = 'fini';
      else if (noms.includes('en cours')) statut = 'cours';
      else if (noms.some((n) => n.includes('valid'))) statut = 'valide';
      const jeu = (noms.find((n) => n.startsWith('jeu:')) || '').slice(4);
      return { titre: i.title, jeu, date: i.created_at.slice(0, 10), pourquoi: '', statut, url: i.html_url };
    });
  return [...depuisIssues, ...depuisFichiers];
}

function rendreTableau() {
  const colonnes = [
    ['attente', 'À décider', 'c-attente'], ['valide', 'Validées', 'c-valide'],
    ['cours', 'En cours', 'c-cours'], ['fini', 'Terminées', 'c-fini'],
  ];
  const props = propositionsFusionnees();
  const zone = $('#tableau');
  zone.textContent = '';
  for (const [cle, titre, classe] of colonnes) {
    const liste = props.filter((p) => p.statut === cle);
    const col = el('div', { class: 'colonne ' + classe },
      el('h3', {}, titre, el('span', { class: 'compte' }, String(liste.length))));
    if (!liste.length) col.append(el('p', { class: 'vide' }, cle === 'attente' ? 'Rien à décider. 👌' : '—'));
    for (const p of liste) {
      const carte = el('div', { class: 'carte' },
        el('a', { class: 'titre', href: p.url, target: '_blank', rel: 'noopener' }, p.titre),
        el('span', { class: 'meta' }, [p.jeu, p.date].filter(Boolean).join(' · ')),
        p.pourquoi ? el('p', { class: 'pourquoi' }, p.pourquoi.length > 160 ? p.pourquoi.slice(0, 158) + '…' : p.pourquoi) : null);
      if (cle === 'attente') {
        carte.append(el('div', { class: 'actions' },
          el('a', { href: p.url, target: '_blank', rel: 'noopener' }, 'Lire'),
          p.editer ? el('a', { class: 'oui', href: p.editer, target: '_blank', rel: 'noopener', title: 'Remplacer « en attente » par « validé » ou « refusé »' }, 'Décider') : null));
      }
      col.append(carte);
    }
    zone.append(col);
  }
  const refusees = props.filter((p) => p.statut === 'refuse');
  if (refusees.length) {
    zone.append(el('details', { class: 'refusees' }, el('summary', {}, `Refusées (${refusees.length})`),
      el('ul', {}, refusees.map((p) => el('li', {}, el('a', { href: p.url, target: '_blank', rel: 'noopener' }, p.titre))))));
  }
}

// ---------------------------------------------------------------- Salle des jeux
const ICONES = { 'ricochet': '🔗', 'survival-games': '⚔️', 'riftbound-vault': '🃏', 'coach-volley': '🏐' };
function rendreJeux() {
  const zone = $('#jeux');
  zone.textContent = '';
  if (!etat.data.projets.length) { zone.append(el('p', { class: 'vide' }, 'Le catalogue est vide.')); return; }
  for (const p of etat.data.projets) {
    const depot = p.depot.split('/')[1];
    const dernier = etat.commits.find((c) => c.depot === depot);
    zone.append(el('div', { class: 'jeu' },
      el('span', { class: 'icone', 'aria-hidden': 'true' }, ICONES[depot] || (p.type === 'appli' ? '🧰' : '🎮')),
      el('div', { class: 'infos' },
        el('div', {}, el('span', { class: 'nom' }, p.nom), el('span', { class: 'type' }, p.type === 'appli' ? 'appli' : 'jeu')),
        el('div', { class: 'resume' }, p.resume),
        dernier ? el('div', { class: 'maj' }, `Dernière modif ${ilYa(dernier.date)} : ${dernier.message.slice(0, 70)}`) : null),
      p.lien ? el('a', { class: 'jouer', href: p.lien, target: '_blank', rel: 'noopener' }, p.type === 'appli' ? 'Ouvrir' : 'Jouer') : null));
  }
}

// ---------------------------------------------------------------- Fil d'activité
function rendreFil() {
  const ol = $('#fil');
  ol.textContent = '';
  const items = etat.commits.slice(0, 30).map((c) => ({
    date: c.date, emoji: c.role ? PAR_ID[c.role].emoji : '🧑',
    texte: `${c.role ? PAR_ID[c.role].nom : 'Toi'} · ${nomProjet(c.depot)} : ${c.message}`, url: c.url,
  }));
  for (const i of etat.issues.filter((x) => !x.pull_request).slice(0, 10)) {
    const idee = i.labels.some((l) => /id[ée]e/i.test(l.name));
    items.push({ date: i.created_at, emoji: idee ? '💡' : '📋', texte: `${idee ? 'Nouvelle idée' : 'Proposition'} : ${i.title}`, url: i.html_url });
  }
  items.sort((a, b) => new Date(b.date) - new Date(a.date));
  if (!items.length) { ol.append(el('li', {}, el('span', {}), el('span', { class: 'vide' }, 'Pas encore d\'activité à afficher.'))); return; }
  for (const i of items.slice(0, 30)) {
    ol.append(el('li', {}, el('span', { class: 'qui', 'aria-hidden': 'true' }, i.emoji),
      el('span', {}, el('a', { href: i.url, target: '_blank', rel: 'noopener' }, i.texte), el('br'), el('span', { class: 'quand' }, ilYa(i.date)))));
  }
}

// ---------------------------------------------------------------- Boîte à idées
function rendreChoixProjet() {
  const select = $('#choix-projet');
  const actuel = select.value;
  select.textContent = '';
  select.append(el('option', { value: 'nouveau-jeu' }, '✨ Un nouveau jeu'));
  for (const p of etat.data.projets) select.append(el('option', { value: p.nom }, p.nom));
  select.append(el('option', { value: 'studio' }, '🏢 Le studio lui-même'));
  if (actuel) select.value = actuel;
}

$('#form-idee').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const projet = f.get('projet');
  const cible = projet === 'nouveau-jeu' ? 'Un nouveau jeu' : projet === 'studio' ? 'Le studio' : projet;
  const corps = `**Pour :** ${cible}\n\n${(f.get('details') || '').trim() || '_Pas de détails._'}\n\n---\n_Envoyée depuis le QG du studio. Elle sera lue quand le patron humain le demandera._`;
  const url = new URL(`https://github.com/${COMPTE}/${DEPOT_STUDIO}/issues/new`);
  url.searchParams.set('title', `💡 ${f.get('titre').trim()}`);
  url.searchParams.set('body', corps);
  url.searchParams.set('labels', 'idée');
  window.open(url.toString(), '_blank', 'noopener');
  e.target.reset();
});

// ---------------------------------------------------------------- Ensemble
function rendreEtatDirect() {
  const n = $('#etat-direct');
  n.className = 'etat-direct' + (etat.erreur ? ' erreur' : '');
  n.textContent = '';
  n.append(el('span', { class: 'point' }),
    etat.erreur ? `Données partielles (${etat.erreur})` : `${parServeur ? 'En temps réel' : 'En direct'} · mis à jour ${ilYa(etat.derniereMaj)}`);
}

function rendreTout() {
  construireCalque();
  rendreEquipeTexte();
  rendreTableau();
  rendreJeux();
  rendreFil();
  rendreChoixProjet();
  rendreEtatDirect();
  if (!animer) dessiner(performance.now());
}

async function demarrer() {
  requestAnimationFrame(boucle);
  await tourner();
  setInterval(rendreEtatDirect, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tourner(); });
}
demarrer();
