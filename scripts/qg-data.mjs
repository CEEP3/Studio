// Prépare qg/data.json pour le QG du studio, à partir des fichiers du dépôt (sans dépendance, Node 20+).
// Lancé par l'action « QG du studio » à chaque mise à jour de main. Les commits des jeux, eux, sont lus en
// direct par le site.

import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';

const lire = (f) => (existsSync(f) ? readFileSync(f, 'utf8') : '');

// Tableaux Markdown du catalogue : « ## Jeux » et « ## Applications ».
function catalogue() {
  const projets = [];
  let type = 'jeu';
  for (const ligne of lire('catalogue.md').split('\n')) {
    if (/^##\s+Applications/i.test(ligne)) type = 'appli';
    if (/^##\s+Jeux/i.test(ligne)) type = 'jeu';
    if (!ligne.startsWith('|') || /^\|\s*-/.test(ligne)) continue;
    const c = ligne.split('|').slice(1, -1).map((x) => x.trim());
    if (c.length < 5 || /^(jeu|appli)$/i.test(c[0])) continue;
    const lien = (c[2].match(/<([^>]+)>/) || [])[1] || '';
    const depot = (c[3].match(/\[([^\]]+)\]/) || [])[1] || '';
    projets.push({ nom: c[0], resume: c[1], lien, depot, etat: c[4], type });
  }
  return projets;
}

function propositions() {
  const dossier = 'propositions';
  if (!existsSync(dossier)) return [];
  return readdirSync(dossier)
    .filter((f) => /^\d{4}-\d{2}-\d{2}-.+\.md$/.test(f))
    .map((f) => {
      const t = lire(`${dossier}/${f}`);
      const statut = ((t.match(/^Statut\s*:\s*(.+)$/im) || [])[1] || 'en attente').trim();
      const titre = ((t.match(/^#{1,2}\s+(.+)$/m) || [])[1] || f).trim();
      const jeu = ((t.match(/\*\*Jeu\s*:\*\*\s*([^*\n]+?)(\s{2,}|\*\*|$)/m) || [])[1] || '').trim();
      const par = ((t.match(/\*\*Propos[ée] par\s*:\*\*\s*([^\n]+)/m) || [])[1] || '').trim();
      const pourquoi = ((t.match(/\*\*Pourquoi\s*:\*\*\s*([\s\S]+?)(\n\n|\n\*\*)/m) || [])[1] || '').replace(/\s+/g, ' ').trim();
      return { fichier: f, date: f.slice(0, 10), titre, jeu, par, statut, pourquoi };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

function annonces() {
  const dossier = 'annonces';
  if (!existsSync(dossier)) return [];
  return readdirSync(dossier)
    .filter((f) => /^\d{4}-\d{2}-\d{2}-.+\.md$/.test(f))
    .sort()
    .reverse()
    .slice(0, 10)
    .map((f) => ({ fichier: f, date: f.slice(0, 10), debut: lire(`${dossier}/${f}`).replace(/\s+/g, ' ').slice(0, 160) }));
}

const data = { genere_le: new Date().toISOString(), projets: catalogue(), propositions: propositions(), annonces: annonces() };
writeFileSync('qg/data.json', JSON.stringify(data, null, 2) + '\n');
console.log(`QG : ${data.projets.length} projets, ${data.propositions.length} propositions, ${data.annonces.length} annonces.`);
