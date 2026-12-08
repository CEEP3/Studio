// Outils Discord du studio, sans dépendance (Node 20+).
//
//   node scripts/discord.mjs inspecter
//       Lit les catégories et salons du serveur et écrit discord/structure.json,
//       pour que l'équipe connaisse la trame des jeux déjà en test.
//
//   node scripts/discord.mjs creer discord/jeux/<jeu>.json
//       Avec « forum » : crée la publication du nouveau jeu dans ce forum (cas du serveur actuel : « à-tester »).
//       Avec « modele » : crée la catégorie ou les salons du nouveau jeu en copiant ceux d'un jeu existant.
//
//   node scripts/discord.mjs message discord/messages/<fichier>.json
//       Écrit un message dans des publications déjà existantes d'un forum (par exemple pour annoncer une
//       nouvelle adresse dans la publication de chaque appli), et peut corriger un texte (un lien) dans le
//       premier message de la publication, s'il a été écrit par le bot. Un message déjà présent n'est pas reposté.
//
// Variables : DISCORD_BOT_TOKEN, DISCORD_GUILD_ID.
// Test sans Discord : DISCORD_FIXTURE=<structure.json> affiche ce qui serait créé, sans rien créer.
// Essai sur le vrai serveur sans rien publier : DISCORD_ESSAI=1 (lecture seule, pour « message »).

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const API = 'https://discord.com/api/v10';
const TOKEN = process.env.DISCORD_BOT_TOKEN;
const GUILD = process.env.DISCORD_GUILD_ID;
const FIXTURE = process.env.DISCORD_FIXTURE;
const ESSAI = process.env.DISCORD_ESSAI === '1';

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

// Les publications de chaque forum, avec leur premier message : c'est la trame à reproduire.
async function lireForums(tous) {
  const forumsSrv = tous.filter((c) => c.type === 15);
  if (!forumsSrv.length) return [];
  const actifs = (await api('GET', `/guilds/${GUILD}/threads/active`)).threads ?? [];
  const sortie = [];
  for (const f of forumsSrv) {
    const tags = Object.fromEntries((f.available_tags ?? []).map((t) => [t.id, t.name]));
    let fils = actifs.filter((t) => t.parent_id === f.id);
    try {
      fils = fils.concat((await api('GET', `/channels/${f.id}/threads/archived/public?limit=50`)).threads ?? []);
    } catch { /* pas le droit de lire l'historique : on garde les publications actives */ }
    const publications = [];
    for (const t of fils.slice(0, 30)) {
      let message = '';
      try { message = (await api('GET', `/channels/${t.id}/messages/${t.id}`)).content ?? ''; } catch { message = '(illisible)'; }
      publications.push({ titre: t.name, etiquettes: (t.applied_tags ?? []).map((id) => tags[id] ?? id), message: message.slice(0, 1800) });
    }
    sortie.push({ forum: f.name, etiquettes_disponibles: Object.values(tags), publications });
  }
  return sortie;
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
  const forums = FIXTURE ? [] : await lireForums(tous);
  mkdirSync('discord', { recursive: true });
  writeFileSync('discord/structure.json', JSON.stringify({ lu_le: new Date().toISOString(), resume, forums }, null, 2) + '\n');
  console.log(JSON.stringify({ resume, forums }, null, 2));
}

// Crée la publication d'un nouveau jeu dans un forum (par exemple « à-tester »).
async function creerPublication(spec, tous) {
  const forum = tous.find((c) => c.type === 15 && slug(c.name) === slug(spec.forum))
    ?? tous.find((c) => c.type === 15 && slug(c.name).includes(slug(spec.forum)));
  if (!forum) throw new Error(`Forum « ${spec.forum} » introuvable. Lancez « inspecter ».`);
  const titre = (spec.titre ?? spec.jeu).slice(0, 100);
  const message = String(spec.message ?? '').trim();
  if (!message) throw new Error('« message » est obligatoire pour une publication de forum.');
  if (message.length > 2000) throw new Error(`Message trop long (${message.length} caractères, 2 000 au maximum).`);
  const parNom = Object.fromEntries((forum.available_tags ?? []).map((t) => [norm(t.name), t.id]));
  const tags = (spec.etiquettes ?? []).map((n) => parNom[norm(n)]).filter(Boolean).slice(0, 5);
  const inconnues = (spec.etiquettes ?? []).filter((n) => !parNom[norm(n)]);
  console.log(`Publication « ${titre} » dans le forum #${forum.name}${tags.length ? ` (${tags.length} étiquette(s))` : ''}`);
  if (inconnues.length) console.log(`  étiquettes ignorées, absentes du forum : ${inconnues.join(', ')}`);
  if (FIXTURE) { console.log(message); console.log('(test : rien n\'a été publié)'); return; }
  const actifs = (await api('GET', `/guilds/${GUILD}/threads/active`)).threads ?? [];
  if (actifs.some((t) => t.parent_id === forum.id && norm(t.name) === norm(titre))) {
    console.log('Une publication de ce nom existe déjà : rien à faire.');
    return;
  }
  const corps = { name: titre, message: { content: message, allowed_mentions: { parse: [] } } };
  if (tags.length) corps.applied_tags = tags;
  await api('POST', `/channels/${forum.id}/threads`, corps);
  console.log('Publié.');
}

async function creer(fichier) {
  const spec = JSON.parse(readFileSync(fichier, 'utf8'));
  if (spec.forum) return creerPublication(spec, await salonsDuServeur());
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

// Écrit dans des publications existantes d'un forum. Fichier :
// { "forum": "à-tester", "messages": [ { "publication": "Coach volley", "message": "…",
//   "remplacer": { "ancien texte": "nouveau texte" } } ] }
async function messages(fichier) {
  const spec = JSON.parse(readFileSync(fichier, 'utf8'));
  if (!spec.forum || !Array.isArray(spec.messages)) throw new Error(`${fichier} : « forum » et « messages » sont obligatoires.`);
  const tous = await salonsDuServeur();
  const forum = tous.find((c) => c.type === 15 && slug(c.name) === slug(spec.forum))
    ?? tous.find((c) => c.type === 15 && slug(c.name).includes(slug(spec.forum)));
  if (!forum) throw new Error(`Forum « ${spec.forum} » introuvable.`);
  const moi = (await api('GET', '/users/@me')).id;
  let fils = ((await api('GET', `/guilds/${GUILD}/threads/active`)).threads ?? []).filter((t) => t.parent_id === forum.id);
  try {
    fils = fils.concat((await api('GET', `/channels/${forum.id}/threads/archived/public?limit=100`)).threads ?? []);
  } catch { /* historique illisible : publications actives seulement */ }
  let erreurs = 0;
  for (const m of spec.messages) {
    const texte = String(m.message ?? '').trim();
    const cible = slug(m.publication ?? '');
    const pub = fils.find((t) => slug(t.name) === cible) ?? fils.find((t) => slug(t.name).includes(cible));
    if (!pub) { console.log(`❌ Publication « ${m.publication} » introuvable dans #${forum.name}.`); erreurs++; continue; }
    if (!texte || texte.length > 2000) { console.log(`❌ « ${pub.name} » : message vide ou trop long (${texte.length}/2000).`); erreurs++; continue; }
    console.log(`Publication « ${pub.name} »${pub.thread_metadata?.locked ? ' (verrouillée)' : ''}`);

    // 1. Corriger le premier message (s'il vient du bot)
    if (m.remplacer && Object.keys(m.remplacer).length) {
      try {
        const premier = await api('GET', `/channels/${pub.id}/messages/${pub.id}`);
        let nouveau = premier.content ?? '';
        for (const [a, b] of Object.entries(m.remplacer)) nouveau = nouveau.split(a).join(b);
        if (nouveau === premier.content) console.log('  premier message : rien à corriger');
        else if (premier.author?.id !== moi) console.log('  premier message : écrit par quelqu\'un d\'autre que le bot, à corriger à la main');
        else if (ESSAI) console.log('  premier message : serait corrigé');
        else { await api('PATCH', `/channels/${pub.id}/messages/${pub.id}`, { content: nouveau, allowed_mentions: { parse: [] } }); console.log('  premier message : corrigé'); }
      } catch (e) { console.log(`  premier message : illisible (${e.message.slice(0, 80)})`); }
    }

    // 2. Poster le message, sauf s'il y est déjà
    const recents = await api('GET', `/channels/${pub.id}/messages?limit=50`);
    if (recents.some((r) => (r.content ?? '').trim() === texte)) { console.log('  message : déjà publié, rien à faire'); continue; }
    if (ESSAI) { console.log('  message : serait publié :\n' + texte.replace(/^/gm, '    | ')); continue; }
    await api('POST', `/channels/${pub.id}/messages`, { content: texte, allowed_mentions: { parse: [] } });
    console.log('  message : publié');
  }
  if (ESSAI) console.log('(essai : rien n\'a été publié ni modifié)');
  if (erreurs) throw new Error(`${erreurs} publication(s) non traitée(s).`);
}

const [cmd, arg] = process.argv.slice(2);
try {
  if (cmd === 'inspecter') await inspecter();
  else if (cmd === 'creer' && arg) await creer(arg);
  else if (cmd === 'message' && arg) await messages(arg);
  else { console.error('Usage : node scripts/discord.mjs inspecter | creer discord/jeux/<jeu>.json | message discord/messages/<fichier>.json'); process.exit(2); }
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
