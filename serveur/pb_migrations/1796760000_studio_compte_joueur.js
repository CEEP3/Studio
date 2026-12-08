/// <reference path="../pb_data/types.d.ts" />
// Le compte joueur du studio, commun à tous les jeux : un pseudo et un mot de passe, sans e-mail.
// Chaque jeu range ses propres données dans des collections à son nom, reliées à « users ».
// Les amis (« amis ») sont communs à tous les jeux. Notice : docs/compte-joueur.md.
migrate((app) => {
  const users = app.findCollectionByNameOrId("users");
  users.fields.add(new TextField({
    name: "pseudo", required: true, min: 3, max: 20, pattern: "^[A-Za-z0-9_-]+$", presentable: true,
  }));
  users.fields.getByName("email").required = false;
  users.fields.getByName("password").min = 6;
  users.indexes.push("CREATE UNIQUE INDEX idx_users_pseudo ON users (pseudo COLLATE NOCASE)");
  users.passwordAuth.enabled = true;
  users.passwordAuth.identityFields = ["pseudo"];
  users.authToken.duration = 30 * 24 * 3600; // 30 jours, prolongés à chaque visite
  users.otp.enabled = false;
  users.mfa.enabled = false;
  // Chacun ne voit et ne modifie que son propre compte ; le pseudo ne change pas après la création.
  users.listRule = "id = @request.auth.id";
  users.viewRule = "id = @request.auth.id";
  users.updateRule = "id = @request.auth.id && @request.body.pseudo:isset = false";
  users.deleteRule = "id = @request.auth.id";
  users.createRule = "";
  app.save(users);

  // Amis, communs à tous les jeux (« ami » suit « user », sans réciprocité obligatoire)
  const amis = new Collection({
    type: "base", name: "amis",
    listRule: null, viewRule: null, createRule: null, updateRule: null, deleteRule: null,
    fields: [
      { name: "user", type: "relation", required: true, collectionId: users.id, cascadeDelete: true, maxSelect: 1 },
      { name: "ami", type: "relation", required: true, collectionId: users.id, cascadeDelete: true, maxSelect: 1 },
      { name: "created", type: "autodate", onCreate: true, onUpdate: false },
    ],
    indexes: [
      "CREATE UNIQUE INDEX idx_amis_paire ON amis (user, ami)",
      "CREATE INDEX idx_amis_ami ON amis (ami)",
    ],
  });
  app.save(amis);

  // Limites anti-spam par adresse (l'adresse réelle arrive par l'en-tête X-Real-IP posé par Caddy)
  const s = app.settings();
  s.trustedProxy.headers = ["X-Real-IP"];
  s.rateLimits.enabled = true;
  s.rateLimits.rules = [
    { label: "*:auth", maxRequests: 10, duration: 60 },
    { label: "*:create", maxRequests: 30, duration: 10 },
    { label: "/api/", maxRequests: 300, duration: 10 },
  ];
  app.save(s);
}, (app) => {
  app.delete(app.findCollectionByNameOrId("amis"));
  const users = app.findCollectionByNameOrId("users");
  users.indexes = users.indexes.filter((i) => i.indexOf("idx_users_pseudo") < 0);
  users.fields.removeByName("pseudo");
  users.fields.getByName("email").required = true;
  users.passwordAuth.identityFields = ["email"];
  app.save(users);
});
