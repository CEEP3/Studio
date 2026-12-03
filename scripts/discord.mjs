// Outils Discord du studio, sans dépendance (Node 20+).
//
//   node scripts/discord.mjs inspecter
//       Lit les catégories et salons du serveur et écrit discord/structure.json,
//       pour que l'équipe connaisse la trame des jeux déjà en test.
//
//   node scripts/discord.mjs creer discord/jeux/<jeu>.json
//       Crée la catégorie et les salons d'un nouveau jeu en copiant la trame d'un jeu existant.
//
// Variables : DISCORD_BOT_TOKEN, DISCORD_GUILD_ID.
// Test sans Discord : DISCORD_FIXTURE=<structure.json> affiche ce qui serait créé, sans rien créer.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const API = 'https://discord.com/api/v10';
const TOKEN = process.env.DISCORD_BOT_TOKEN;
const GUILD = process.env.DISCORD_GUILD_ID;
const FIXTURE = process.env.DISCORD_FIXTURE;

const TYPES = { 0: 'texte', 2: 'vocal', 4: 'catégorie', 5: 'annonces', 13: 'conférence', 15: 'forum', 16: 'média' };
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(method, path, body) {
  for (let essai = 0; essai < 5; essai++) {
    const res = await fetch(API + path, {
      method,
      headers: { Authorization: `Bot ${TOKEN}`, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (res.status === 429) {
      const { retry_after = 1 } = await res.json().catch(() => ({}));
      await pause(Math.ceil(retry_after * 1000) + 250);
      continue;
    }
    if (!res.ok) throw new Error(`${method} ${path} : ${res.status} ${await res.text()}`);
    await pause(400);
    return res.status === 204 ? null : res.json();
  }
  throw new Error(`${method} ${path} : trop de limitations de débit`);
}

async function salonsDuServeur() {
  if (FIXTURE) {
    const s = JSON.parse(readFileSync(FIXTURE, 'utf8'));
    return s.brut ?? s;
  }
  if (!TOKEN || !GUILD) throw new Error('DISCORD_BOT_TOKEN et DISCORD_GUILD_ID sont nécessaires.');
  return api('GET', `/guilds/${GUILD}/channels`);
}

const norm = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const slug = (t) => norm(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Remplace le nom du jeu modèle par celui du nouveau jeu. Dans un nom de salon texte (minuscules et tirets
// côté Discord), on met la forme « slug » du nouveau nom : « Carte Mystère » devient « carte-mystere ».
function renommer(texte, modele, jeu, formeSalon = false) {
  if (!texte) return texte;
  const echap = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const remplacement = formeSalon ? slug(jeu) : jeu;
  let t = texte.replace(new RegExp(echap(modele), 'gi'), remplacement);
  if (slug(modele) !== norm(modele)) t = t.replace(new RegExp(echap(slug(modele)), 'gi'), remplacement);
  return t;
}
const estSalonTexte = (type) => [0, 5, 15, 16].includes(type);
const nomCopie = (src, modele, jeu) => renommer(src.name, modele, jeu, estSalonTexte(src.type));

function copieSalon(src, modele, jeu, parentId) {
  const c = {
    name: nomCopie(src, modele, jeu),
    type: src.type,
    permission_overwrites: (src.permission_overwrites ?? []).map(({ id, type, allow, deny }) => ({ id, type, allow, deny })),
  };
  if (parentId) c.parent_id = parentId;
  for (const k of ['nsfw', 'rate_limit_per_user', 'bitrate', 'user_limit', 'default_auto_archive_duration',
    'default_sort_order', 'default_forum_layout', 'default_thread_rate_limit_per_user', 'video_quality_mode']) {
    if (src[k] !== undefined && src[k] !== null) c[k] = src[k];
  }
  if (src.topic) c.topic = renommer(src.topic, modele, jeu);
  if (src.available_tags?.length) {
    c.available_tags = src.available_tags.map(({ name, moderated, emoji_name, emoji_id }) => ({ name, moderated, emoji_name, emoji_id }));
  }
  if (src.default_reaction_emoji) c.default_reaction_emoji = src.default_reaction_emoji;
  return c;
}

async function inspecter() {
  const tous = await salonsDuServeur();
  const cats = tous.filter((c) => c.type === 4).sort((a, b) => a.position - b.position);
  const resume = cats.map((cat) => ({
    categorie: cat.name,
    salons: tous.filter((c) => c.parent_id === cat.id).sort((a, b) => a.position - b.position)
      .map((c) => ({ nom: c.name, type: TYPES[c.type] ?? c.type, sujet: c.topic || undefined })),
  }));
  const sans = tous.filter((c) => c.type !== 4 && !c.parent_id).map((c) => ({ nom: c.name, type: TYPES[c.type] ?? c.type }));
  if (sans.length) resume.unshift({ categorie: '(sans catégorie)', salons: sans });
  mkdirSync('discord', { recursive: true });
  writeFileSync('discord/structure.json', JSON.stringify({ lu_le: new Date().toISOString(), resume }, null, 2) + '\n');
  console.log(JSON.stringify(resume, null, 2));
}

async function creer(fichier) {
  const spec = JSON.parse(readFileSync(fichier, 'utf8'));
  const { jeu, modele } = spec;
  if (!jeu || !modele) throw new Error(`${fichier} : « jeu » et « modele » sont obligatoires.`);
  const tous = await salonsDuServeur();
  const cats = tous.filter((c) => c.type === 4);

  // Cas 1 : chaque jeu a sa catégorie. On copie la catégorie du jeu modèle et tous ses salons.
  const catModele = cats.find((c) => norm(c.name) === norm(modele))
    ?? cats.find((c) => norm(c.name).includes(norm(modele)));
  let plan;
  if (catModele && !spec.dans_categorie) {
    const enfants = tous.filter((c) => c.parent_id === catModele.id).sort((a, b) => a.position - b.position);
    const nomCat = spec.nom_categorie ?? renommer(catModele.name, modele, jeu);
    if (cats.some((c) => norm(c.name) === norm(nomCat))) {
      console.log(`La catégorie « ${nomCat} » existe déjà : rien à faire.`);
      return;
    }
    plan = { categorie: { ...copieSalon(catModele, modele, jeu), name: nomCat, position: catModele.position + 1 }, salons: enfants };
  } else {
    // Cas 2 : les jeux sont des salons à l'intérieur d'une catégorie (par exemple « À tester »).
    const cible = spec.dans_categorie
      ? cats.find((c) => norm(c.name).includes(norm(spec.dans_categorie)))
      : null;
    const sources = tous.filter((c) => c.type !== 4 && slug(c.name).includes(slug(modele))
      && (!cible || c.parent_id === cible.id)).sort((a, b) => a.position - b.position);
    if (!sources.length) throw new Error(`Aucune catégorie ni aucun salon ne correspond au modèle « ${modele} ». Lancez « inspecter ».`);
    const parent = cible?.id ?? sources[0].parent_id;
    const existants = new Set(tous.filter((c) => c.parent_id === parent).map((c) => c.name));
    plan = { categorie: null, parent, salons: sources.filter((s) => !existants.has(nomCopie(s, modele, jeu))) };
  }

  const nomParent = plan.categorie?.name ?? cats.find((c) => c.id === plan.parent)?.name ?? '(sans catégorie)';
  console.log(`Nouveau jeu « ${jeu} », sur le modèle de « ${modele} » :`);
  console.log(`  ${plan.categorie ? 'nouvelle catégorie' : 'dans la catégorie'} « ${nomParent} »`);
  for (const s of plan.salons) console.log(`  + ${TYPES[s.type] ?? s.type} #${nomCopie(s, modele, jeu)}`);
  if (FIXTURE) { console.log('(test : rien n\'a été créé)'); return; }

  let parentId = plan.parent;
  if (plan.categorie) parentId = (await api('POST', `/guilds/${GUILD}/channels`, plan.categorie)).id;
  for (const s of plan.salons) {
    try {
      await api('POST', `/guilds/${GUILD}/channels`, copieSalon(s, modele, jeu, parentId));
    } catch (e) {
      // Un salon d'annonces demande un serveur Communauté : on le recrée alors en salon texte.
      if (s.type === 5) await api('POST', `/guilds/${GUILD}/channels`, { ...copieSalon(s, modele, jeu, parentId), type: 0 });
      else throw e;
    }
  }
  console.log('Terminé.');
}

const [cmd, arg] = process.argv.slice(2);
try {
  if (cmd === 'inspecter') await inspecter();
  else if (cmd === 'creer' && arg) await creer(arg);
  else { console.error('Usage : node scripts/discord.mjs inspecter | creer discord/jeux/<jeu>.json'); process.exit(2); }
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
