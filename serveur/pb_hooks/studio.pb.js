/// <reference path="../pb_data/types.d.ts" />
// Compte joueur du studio :
// - la connexion accepte le pseudo sans tenir compte des majuscules (« cmoi » ouvre le compte « Cmoi »), comme avant sur Supabase ;
// - verrou par compte : après 10 mauvais mots de passe en 15 minutes, le compte refuse toute connexion pendant 15 minutes
//   (en plus de la limite par adresse : 10 connexions par minute). Compteurs en mémoire, remis à zéro au redémarrage.
// Rien ne peut être défini hors du gestionnaire : PocketBase isole chaque gestionnaire.
onRecordAuthWithPasswordRequest((e) => {
  const ESSAIS = 10, FENETRE = 15 * 60 * 1000, ATTENTE = 15 * 60 * 1000;
  if (!e.record && e.identity) {
    const rows = arrayOf(new DynamicModel({ id: "" }));
    e.app.db().newQuery("SELECT id FROM users WHERE pseudo = {:p} COLLATE NOCASE LIMIT 1")
      .bind({ p: String(e.identity).trim() }).all(rows);
    if (rows.length) e.record = e.app.findRecordById("users", rows[0].id);
    // sinon : pseudo inconnu, PocketBase répondra « identifiants incorrects »
  }
  if (!e.record) return e.next();

  const cle = "verrou:" + e.record.id, maintenant = Date.now();
  let v = null;
  try { v = JSON.parse(e.app.store().get(cle) || "null"); } catch (_) { v = null; }
  if (v && v.jusqua > maintenant) {
    const min = Math.ceil((v.jusqua - maintenant) / 60000);
    throw new ApiError(429, "Trop de mauvais mots de passe pour ce compte. Réessaie dans " + min + " min.", {});
  }
  try {
    const r = e.next();
    e.app.store().remove(cle);   // connexion réussie : on oublie les erreurs
    return r;
  } catch (err) {
    if (!v || maintenant - v.debut > FENETRE) v = { debut: maintenant, n: 0, jusqua: 0 };
    v.n++;
    if (v.n >= ESSAIS) v = { debut: maintenant, n: 0, jusqua: maintenant + ATTENTE };
    e.app.store().set(cle, JSON.stringify(v));
    throw err;
  }
}, "users");
