/// <reference path="../pb_data/types.d.ts" />
// Compte joueur du studio : la connexion accepte le pseudo sans tenir compte des majuscules
// (« cmoi » ouvre le compte « Cmoi »), comme avant sur Supabase.
onRecordAuthWithPasswordRequest((e) => {
  if (!e.record && e.identity) {
    const rows = arrayOf(new DynamicModel({ id: "" }));
    e.app.db().newQuery("SELECT id FROM users WHERE pseudo = {:p} COLLATE NOCASE LIMIT 1")
      .bind({ p: String(e.identity).trim() }).all(rows);
    if (rows.length) e.record = e.app.findRecordById("users", rows[0].id);
    // sinon : pseudo inconnu, PocketBase répondra « identifiants incorrects »
  }
  return e.next();
}, "users");
