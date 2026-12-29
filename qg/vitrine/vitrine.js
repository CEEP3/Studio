// La vitrine du studio : intro animée, galerie, fiches, chronologie. Aucune dépendance.
import { PROJETS, STUDIO } from './projets.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const souris = matchMedia('(hover: hover)').matches;
const media = (p, f) => `media/${p.id}/${f}`;
const affiche = (p) => media(p, p.medias[0].f);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const dateFr = (iso) => { const [a, m, j] = iso.split('-').map(Number); return `${j === 1 ? '1er' : j} ${MOIS[m - 1]} ${a}`; };
const nombre = (n) => n.toLocaleString('fr-FR');

// ---------- Le ciel de l'intro : étoiles, braises qui montent, constellation autour du curseur ----------
function ciel() {
  const toile = $('#ciel'); const c = toile.getContext('2d');
  let L, H, r, etoiles = [], braises = [];
  const pointeur = { x: -9999, y: -9999 };
  const couleurs = PROJETS.map((p) => p.couleur);
  function taille() {
    r = Math.min(devicePixelRatio || 1, 2); L = toile.clientWidth; H = toile.clientHeight;
    toile.width = L * r; toile.height = H * r; c.setTransform(r, 0, 0, r, 0, 0);
    const n = Math.round(L * H / 5200);
    etoiles = Array.from({ length: n }, () => ({ x: Math.random() * L, y: Math.random() * H, t: Math.random() * 1.6 + .3, p: Math.random() * 6.28, v: Math.random() * .15 + .02 }));
    braises = Array.from({ length: Math.round(n / 4) }, () => nouvelleBraise(true));
  }
  function nouvelleBraise(partout) {
    return { x: Math.random() * L, y: partout ? Math.random() * H : H + 10, v: Math.random() * .6 + .25, d: Math.random() * 6.28, t: Math.random() * 2.2 + .8, col: couleurs[(Math.random() * couleurs.length) | 0], vie: 1 };
  }
  addEventListener('resize', taille); taille();
  addEventListener('pointermove', (e) => { pointeur.x = e.clientX; pointeur.y = e.clientY + scrollY; });
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(toile);
  function image(t) {
    requestAnimationFrame(image);
    if (!visible) return;
    c.clearRect(0, 0, L, H);
    // halo central, comme une planète qui se lève
    const g = c.createRadialGradient(L / 2, H * 1.15, 0, L / 2, H * 1.15, H * .95);
    g.addColorStop(0, 'rgba(242,184,75,.22)'); g.addColorStop(.45, 'rgba(232,102,79,.08)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.fillRect(0, 0, L, H);
    const proches = [];
    for (const e of etoiles) {
      e.y -= e.v; if (e.y < -2) { e.y = H + 2; e.x = Math.random() * L; }
      const a = .35 + .65 * Math.abs(Math.sin(t / 900 + e.p));
      const dx = e.x - pointeur.x, dy = e.y - pointeur.y, d = Math.hypot(dx, dy);
      let x = e.x, y = e.y;
      if (d < 160) { const f = (160 - d) / 160; x += dx / d * f * 18; y += dy / d * f * 18; proches.push([x, y, f]); }
      c.globalAlpha = a; c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, e.t, 0, 6.28); c.fill();
    }
    c.globalAlpha = 1; c.lineWidth = .6;
    for (let i = 0; i < proches.length; i++) for (let j = i + 1; j < proches.length; j++) {
      const [x1, y1, f1] = proches[i], [x2, y2, f2] = proches[j];
      const d = Math.hypot(x1 - x2, y1 - y2);
      if (d < 90) { c.strokeStyle = `rgba(242,184,75,${(1 - d / 90) * Math.min(f1, f2) * .9})`; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
    }
    for (let i = 0; i < braises.length; i++) {
      const b = braises[i];
      b.y -= b.v; b.x += Math.sin(t / 700 + b.d) * .35; b.vie = Math.min(1, b.y / H * 1.4);
      if (b.y < -10) braises[i] = nouvelleBraise(false);
      c.globalAlpha = Math.max(0, b.vie) * .9; c.fillStyle = b.col; c.shadowColor = b.col; c.shadowBlur = 12;
      c.beginPath(); c.arc(b.x, b.y, b.t, 0, 6.28); c.fill();
    }
    c.shadowBlur = 0; c.globalAlpha = 1;
  }
  if (!calme) requestAnimationFrame(image); else image(0);
}

// ---------- Compteurs qui défilent ----------
function compter(el, cible, duree = 1600) {
  if (calme || cible === 0) { el.textContent = nombre(cible); return; }
  const t0 = performance.now();
  const pas = (t) => { const k = Math.min(1, (t - t0) / duree); el.textContent = nombre(Math.round(cible * (1 - Math.pow(1 - k, 4)))); if (k < 1) requestAnimationFrame(pas); };
  requestAnimationFrame(pas);
}

function intro() {
  const jours = Math.round((new Date('2026-12-29') - new Date(STUDIO.debut)) / 864e5) + 1;
  $('#chapo').textContent = `${PROJETS.length} projets, tous jouables en un clic, nés ou grandis au studio en ${jours} jours, avec une équipe d'IA et un patron humain. Tout tourne sur le serveur de la maison, sans dépenser un euro.`;
  const jeux = PROJETS.filter((p) => p.type === 'jeu').length;
  const donnees = [[jeux, 'jeux'], [PROJETS.length - jeux, 'applis'], [jours, 'jours'], [0, 'euro dépensé']];
  $('#compteurs').innerHTML = donnees.map(([n, t]) => `<div class="compteur"><b data-n="${n}">0</b><span>${t}</span></div>`).join('');
  setTimeout(() => $$('#compteurs b').forEach((b) => compter(b, +b.dataset.n)), 1000);
  const imgs = PROJETS.flatMap((p) => p.medias.filter((m) => !m.tel).slice(0, 2).map((m) => media(p, m.f)));
  const html = imgs.map((s) => `<img src="${s}" alt="" loading="lazy" decoding="async">`).join('');
  $('#mosaique').innerHTML = html + html;
}

// ---------- Galerie ----------
function mediaChapitre(p) {
  const img = `<img src="${affiche(p)}" alt="" loading="lazy" decoding="async">`;
  const vid = p.video ? `<video muted loop playsinline preload="none" data-src="${media(p, p.video)}"></video>` : '';
  return p.videoTel ? `<div class="ch-media tel"><div class="telephone">${img}${vid}</div></div>` : `<div class="ch-media">${img}${vid}</div>`;
}

function galerie() {
  const zone = $('#chapitres');
  zone.innerHTML = PROJETS.map((p, i) => `
    <a class="chapitre" href="#/${p.id}" data-id="${p.id}" data-type="${p.type}" style="--c:${p.couleur};--c2:${p.couleur2}">
      ${mediaChapitre(p)}
      <div class="ch-texte">
        <div class="ch-num">${String(i + 1).padStart(2, '0')} · ${p.type === 'jeu' ? 'Jeu' : 'Appli'}</div>
        <h3>${esc(p.nom)}</h3>
        <p class="ch-accroche">${esc(p.accroche)}</p>
        <div class="ch-etiquettes"><span class="etiquette etat">${esc(p.etat)}</span><span class="etiquette">${esc(p.genre)}</span>${p.plateformes.slice(0, 2).map((x) => `<span class="etiquette">${esc(x)}</span>`).join('')}</div>
        <div class="ch-aller"><span aria-hidden="true">→</span>Découvrir le projet</div>
      </div>
    </a>`).join('');

  // Apparition au défilement, et vidéo qui ne joue que quand on la voit
  const vu = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vu'); vu.unobserve(e.target); } }), { threshold: .15 });
  const lecture = new IntersectionObserver((es) => es.forEach((e) => {
    const v = $('video', e.target); if (!v || calme) return;
    if (e.isIntersecting) {
      if (!v.src) v.src = v.dataset.src;
      v.play().then(() => e.target.classList.add('joue')).catch(() => {});
    } else { v.pause(); e.target.classList.remove('joue'); }
  }), { threshold: .55 });
  $$('.chapitre', zone).forEach((ch) => { vu.observe(ch); lecture.observe(ch); });

  // Inclinaison 3D et reflet qui suit la souris
  if (souris && !calme) $$('.chapitre', zone).forEach((ch) => {
    ch.addEventListener('pointermove', (e) => {
      const b = ch.getBoundingClientRect(); const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
      ch.style.setProperty('--ry', `${(x - .5) * 5}deg`); ch.style.setProperty('--rx', `${(.5 - y) * 4}deg`);
      ch.style.setProperty('--mx', `${x * 100}%`); ch.style.setProperty('--my', `${y * 100}%`);
      document.documentElement.style.setProperty('--cc', ch.style.getPropertyValue('--c'));
    });
    ch.addEventListener('pointerleave', () => { ch.style.setProperty('--ry', '0deg'); ch.style.setProperty('--rx', '0deg'); });
  });
  zone.addEventListener('click', (e) => {
    const ch = e.target.closest('.chapitre'); if (!ch) return;
    e.preventDefault(); ouvrir(ch.dataset.id, e.clientX, e.clientY);
  });

  // Filtres
  const filtres = [['tous', 'Tous'], ['jeu', 'Jeux'], ['appli', 'Applis'], ['3d', 'En 3D'], ['tel', 'Sur téléphone'], ['plusieurs', 'À plusieurs']];
  const test = {
    tous: () => true, jeu: (p) => p.type === 'jeu', appli: (p) => p.type === 'appli',
    '3d': (p) => /3D|Godot|Three/i.test(p.genre + p.tech.join()),
    tel: (p) => p.plateformes.some((x) => /Téléphone/.test(x)),
    plusieurs: (p) => /plusieurs|joueurs|multijoueur/i.test(p.points.map((x) => x.join(' ')).join() + p.chiffres.map((c) => c.txt).join()),
  };
  $('#filtres').innerHTML = filtres.map(([k, t], i) => `<button type="button" data-f="${k}" aria-pressed="${i === 0}">${t}</button>`).join('');
  $('#filtres').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#filtres button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    PROJETS.forEach((p) => $(`.chapitre[data-id="${p.id}"]`).classList.toggle('cache', !test[b.dataset.f](p)));
  });
}

// ---------- Coulisses ----------
function coulisses() {
  const ol = $('#circuit');
  ol.innerHTML = STUDIO.recit.map((e, i) => `<li style="--i:${i}"><span class="ic" aria-hidden="true">${e.icone}</span><h3>${esc(e.titre)}</h3><p>${esc(e.texte)}</p></li>`).join('');
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { ol.classList.add('vu'); o.disconnect(); } }, { threshold: .2 }).observe(ol);
}

// ---------- Chronologie de décembre ----------
function chronologie() {
  const evts = {};
  PROJETS.forEach((p) => p.histoire.forEach(([d, t]) => (evts[d] ||= []).push([p, t])));
  let html = '';
  for (let j = 1; j <= 29; j++) {
    const d = `2026-12-${String(j).padStart(2, '0')}`; const l = evts[d] || [];
    const nomJour = new Date(d).toLocaleDateString('fr-FR', { weekday: 'short' });
    html += `<div class="jour ${l.length ? 'plein' : 'vide'}"><div class="jour-date"><b>${j}</b>${nomJour}</div><div class="jour-pastille"></div>
      ${l.map(([p, t]) => `<button class="evt" data-id="${p.id}" style="--c:${p.couleur}"><b>${esc(p.court || p.nom)}</b>${esc(t)}</button>`).join('')}</div>`;
  }
  const frise = $('#frise'); frise.innerHTML = html;
  frise.addEventListener('click', (e) => { const b = e.target.closest('.evt'); if (b && !tire.bouge) ouvrir(b.dataset.id, e.clientX, e.clientY); });
  // Glisser à la souris
  const cadre = $('.frise-cadre'); const tire = { x: 0, s: 0, actif: false, bouge: false };
  cadre.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; Object.assign(tire, { x: e.clientX, s: cadre.scrollLeft, actif: true, bouge: false }); });
  addEventListener('pointermove', (e) => { if (!tire.actif) return; const dx = e.clientX - tire.x; if (Math.abs(dx) > 4) { tire.bouge = true; cadre.classList.add('tire'); } cadre.scrollLeft = tire.s - dx; });
  addEventListener('pointerup', () => { tire.actif = false; cadre.classList.remove('tire'); setTimeout(() => (tire.bouge = false), 0); });
  // Commencer à la fin (aujourd'hui) quand on arrive dessus
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { cadre.scrollTo({ left: cadre.scrollWidth, behavior: calme ? 'auto' : 'smooth' }); o.disconnect(); } }, { threshold: .4 }).observe(cadre);
}

// ---------- La fiche d'un projet ----------
let courant = null, retourFocus = null;
const fiche = $('#fiche'), defile = $('#fiche-defile');

function contenuFiche(p) {
  const i = PROJETS.indexOf(p);
  const prec = PROJETS[(i - 1 + PROJETS.length) % PROJETS.length], suiv = PROJETS[(i + 1) % PROJETS.length];
  let k = 0;
  const lettres = p.nom.split(' ').map((mot) => `<span class="mot">${[...mot].map((ch) => `<span class="l" style="--i:${k++}">${esc(ch)}</span>`).join('')}</span>`).join(' ');
  const video = p.video ? `<video autoplay muted loop playsinline poster="${affiche(p)}" src="${media(p, p.video)}"></video>` : `<img src="${affiche(p)}" alt="">`;
  const heros = p.videoTel
    ? `<div class="f-heros-media tel"><img class="flou" src="${affiche(p)}" alt=""><div class="telephone">${video}</div></div>`
    : `<div class="f-heros-media">${video}</div>`;
  const tels = p.medias.every((m) => m.tel);
  return `
  <header class="f-heros">${heros}
    <div class="f-heros-texte">
      <div class="f-genre">${esc(p.type === 'jeu' ? 'Jeu' : 'Appli')} · ${esc(p.genre)}</div>
      <h1 class="f-titre" id="fiche-titre" aria-label="${esc(p.nom)}">${lettres}</h1>
      <p class="f-accroche">${esc(p.accroche)}</p>
      <div class="f-actions">
        <a class="btn btn-plein" href="${p.lien}" target="_blank" rel="noopener">${p.type === 'jeu' ? '▶ Jouer maintenant' : '▶ Ouvrir l\'appli'}</a>
        ${p.depot ? `<a class="btn btn-creux" href="https://github.com/${p.depot}" target="_blank" rel="noopener">Voir le code</a>` : ''}
      </div>
    </div>
  </header>
  <div class="f-corps">
    <section class="f-bloc f-intro">
      <p class="f-pitch">${esc(p.pitch)}</p>
      <dl class="f-meta">
        <div><dt>État</dt><dd>${esc(p.etat)}</dd></div>
        <div><dt>Se joue sur</dt><dd>${esc(p.plateformes.join(', '))}</dd></div>
        <div><dt>Au studio depuis</dt><dd>${dateFr(p.depuis)}</dd></div>
        <div><dt>Type</dt><dd>${esc(p.genre)}</dd></div>
      </dl>
    </section>
    <section class="f-bloc"><h2>En <em>chiffres</em></h2>
      <div class="f-chiffres">${p.chiffres.map((c) => `<div class="chiffre"><b data-n="${c.n}">0</b><span>${esc(c.txt)}</span></div>`).join('')}</div>
    </section>
    <section class="f-bloc"><h2>Ce qu'on y <em>fait</em></h2>
      <div class="f-points">${p.points.map(([ic, t, x]) => `<div class="point"><span class="ic" aria-hidden="true">${ic}</span><h3>${esc(t)}</h3><p>${esc(x)}</p></div>`).join('')}</div>
    </section>
    <section class="f-bloc"><h2>En <em>images</em></h2>
      <div class="f-images ${tels ? 'tels' : ''}">${p.medias.map((m, k) => `<button class="vignette" data-k="${k}"><img src="${media(p, m.f)}" alt="${esc(m.l)}" loading="lazy" decoding="async"><span>${esc(m.l)}</span></button>`).join('')}</div>
    </section>
    <section class="f-bloc"><h2>Sous le <em>capot</em></h2>
      <div class="f-tech">${p.tech.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
    </section>
    <section class="f-bloc"><h2>Son <em>histoire</em></h2>
      <ol class="f-histoire">${p.histoire.map(([d, t]) => `<li><time datetime="${d}">${dateFr(d)}</time>${esc(t)}</li>`).join('')}</ol>
    </section>
    <nav class="f-bloc f-suite" aria-label="Autres projets">
      <button class="suite prec" data-id="${prec.id}"><img src="${affiche(prec)}" alt=""><small>← Précédent</small><b>${esc(prec.nom)}</b></button>
      <button class="suite suiv" data-id="${suiv.id}"><img src="${affiche(suiv)}" alt=""><small>Suivant →</small><b>${esc(suiv.nom)}</b></button>
    </nav>
  </div>`;
}

let obsFiche;
function ouvrir(id, x, y) {
  const p = PROJETS.find((q) => q.id === id); if (!p) return;
  if (!courant) retourFocus = document.activeElement;
  const deja = !fiche.hidden;
  courant = p;
  if (location.hash !== `#/${id}`) history.pushState(null, '', `#/${id}`);
  fiche.style.setProperty('--c', p.couleur); fiche.style.setProperty('--c2', p.couleur2);
  defile.style.setProperty('--ox', `${x ?? innerWidth / 2}px`); defile.style.setProperty('--oy', `${y ?? innerHeight / 2}px`);
  document.title = `${p.nom} · La vitrine du studio CEEP3`;
  const remplir = () => {
    defile.innerHTML = contenuFiche(p); defile.scrollTop = 0;
    obsFiche?.disconnect();
    obsFiche = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('vu'); obsFiche.unobserve(e.target);
      $$('.chiffre b', e.target).forEach((b, k) => setTimeout(() => compter(b, +b.dataset.n, 1400), k * 120));
    }), { root: defile, threshold: .15 });
    $$('.f-bloc', defile).forEach((b) => obsFiche.observe(b));
  };
  if (deja && !calme) {
    defile.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(30px)' }], { duration: 280, easing: 'ease-in' }).onfinish = () => {
      remplir(); defile.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
    };
  } else {
    remplir();
    fiche.hidden = false; document.body.classList.add('verrou');
    requestAnimationFrame(() => requestAnimationFrame(() => fiche.classList.add('ouverte')));
    $$('.chapitre video').forEach((v) => v.pause());
    setTimeout(() => $('#fiche-fermer').focus({ preventScroll: true }), 50);
  }
}

function fermer(depuisHistorique) {
  if (!courant) return;
  courant = null; fiche.classList.remove('ouverte'); document.body.classList.remove('verrou');
  document.title = 'La vitrine du studio CEEP3';
  if (!depuisHistorique) history.pushState(null, '', location.pathname + location.search);
  setTimeout(() => { if (!courant) { fiche.hidden = true; defile.innerHTML = ''; } }, calme ? 0 : 700);
  retourFocus?.focus?.({ preventScroll: true });
}

function routeur() {
  const id = location.hash.startsWith('#/') ? location.hash.slice(2) : null;
  if (id && PROJETS.some((p) => p.id === id)) { if (courant?.id !== id) ouvrir(id); }
  else fermer(true);
}

// ---------- Visionneuse d'images ----------
const vis = $('#visionneuse'); let visK = 0;
function montrer(k) {
  const m = courant.medias; visK = (k + m.length) % m.length;
  const img = $('img', vis); img.src = media(courant, m[visK].f); img.alt = m[visK].l;
  $('figcaption', vis).textContent = `${m[visK].l} (${visK + 1}/${m.length})`;
  img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
}
function visOuvrir(k) { vis.hidden = false; montrer(k); $('.vis-fermer', vis).focus(); }
function visFermer() { vis.hidden = true; }

function evenements() {
  $('#fiche-fermer').addEventListener('click', () => fermer());
  $('.fiche-fond').addEventListener('click', () => fermer());
  defile.addEventListener('click', (e) => {
    const s = e.target.closest('.suite'); if (s) { ouvrir(s.dataset.id); return; }
    const v = e.target.closest('.vignette'); if (v) visOuvrir(+v.dataset.k);
  });
  $('.vis-prec', vis).addEventListener('click', () => montrer(visK - 1));
  $('.vis-suiv', vis).addEventListener('click', () => montrer(visK + 1));
  $('.vis-fermer', vis).addEventListener('click', visFermer);
  vis.addEventListener('click', (e) => { if (e.target === vis) visFermer(); });
  addEventListener('keydown', (e) => {
    if (!vis.hidden) {
      if (e.key === 'Escape') visFermer(); else if (e.key === 'ArrowLeft') montrer(visK - 1); else if (e.key === 'ArrowRight') montrer(visK + 1);
      return;
    }
    if (!courant) return;
    const i = PROJETS.indexOf(courant);
    if (e.key === 'Escape') fermer();
    else if (e.key === 'ArrowRight' && !e.target.closest('input')) ouvrir(PROJETS[(i + 1) % PROJETS.length].id);
    else if (e.key === 'ArrowLeft' && !e.target.closest('input')) ouvrir(PROJETS[(i - 1 + PROJETS.length) % PROJETS.length].id);
  });
  // Glisser du doigt dans la visionneuse
  let x0 = null;
  vis.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  vis.addEventListener('touchend', (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) montrer(visK + (dx < 0 ? 1 : -1)); x0 = null; });
  addEventListener('popstate', routeur);
  addEventListener('scroll', () => $('#barre').classList.toggle('pleine', scrollY > 40), { passive: true });
}

// ---------- Halo qui suit la souris ----------
function curseur() {
  if (!souris || calme) { $('#curseur').remove(); return; }
  const el = $('#curseur'); let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; });
  (function suivre() { cx += (x - cx) * .12; cy += (y - cy) * .12; el.style.transform = `translate(${cx}px, ${cy}px)`; requestAnimationFrame(suivre); })();
}

ciel(); intro(); galerie(); coulisses(); chronologie(); evenements(); curseur(); routeur();
