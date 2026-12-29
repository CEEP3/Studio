# Le compte joueur du studio

Un seul compte pour tous les jeux du studio : **un pseudo et un mot de passe**, sans e-mail. Il vit dans PocketBase,
sur le serveur de la maison, à l'adresse `https://serveur.tail43c9a7.ts.net/pb/api/` (depuis un jeu servi par le
serveur : le chemin relatif `../pb/api/`).

Aucune bibliothèque n'est nécessaire : de simples requêtes `fetch` suffisent.

## Créer un compte, se connecter

```js
const PB = '../pb/api';
// Inscription (pseudo : 3 à 20 caractères, lettres sans accent, chiffres, - ou _ ; mot de passe : 6 caractères minimum)
await fetch(PB + '/collections/users/records', { method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ pseudo, password, passwordConfirm: password }) });
// Connexion (le pseudo est reconnu sans tenir compte des majuscules)
const r = await fetch(PB + '/collections/users/auth-with-password', { method: 'POST',
  headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ identity: pseudo, password }) });
const { token, record } = await r.json();   // record.id, record.pseudo
```

- Le jeton (`token`) vaut 30 jours. Il s'envoie dans l'en-tête `Authorization: <token>`, sans « Bearer ».
- Pour le prolonger : `POST /collections/users/auth-refresh` avec l'en-tête `Authorization`. La réponse contient
  un nouveau jeton.
- Le pseudo ne change pas après la création. Le compte se supprime par
  `DELETE /collections/users/records/<id>`. Toutes les données qui y sont reliées partent avec, dans tous les jeux.

## Ranger les données d'un jeu

- Chaque jeu a **ses propres collections, à son nom** (`ricochet_profils`, `ricochet_manches`…), reliées au compte
  par un champ `user` (relation vers `users`, suppression en cascade).
- **Les amis sont communs** à tous les jeux : collection `amis` (`user` suit `ami`). Elle est fermée : un jeu y
  accède par ses propres routes serveur, comme le fait Ricochet.
- Tout ce qui rapporte des points, de la monnaie ou un classement se calcule **côté serveur**, dans une route du
  jeu. Les collections restent alors fermées (règles nulles), pour qu'un joueur ne puisse pas tricher en modifiant
  le jeu.

## Où mettre le code serveur d'un jeu

Dans le dépôt du jeu, dossier `serveur/` :

- `serveur/pb_migrations/<nombre>_<jeu>_<quoi>.js` : création des collections (migrations PocketBase) ;
- `serveur/pb_hooks/<jeu>….js` : routes, tâches planifiées (`<jeu>.pb.js` est chargé ; les autres fichiers sont
  des modules chargés avec `require`).

Le nom de dossier du jeu dans `~/apps` doit préfixer ces fichiers. Après chaque fusion sur `main`, le déployeur
du serveur les copie dans PocketBase et le relance. Si PocketBase ne repart pas, l'ancien code est remis tout seul
et le journal du déployeur l'indique.

Le compte lui-même (champ `pseudo`, collection `amis`, limites anti-spam) est défini dans ce dépôt :
`serveur/pb_migrations/1796760000_studio_compte_joueur.js` et `serveur/pb_hooks/studio.pb.js`.

## Limites anti-spam

Par adresse : 10 connexions par minute, 30 créations par 10 secondes, 300 requêtes par 10 secondes.

Par compte : après 10 mauvais mots de passe en 15 minutes, le compte refuse toute connexion pendant 15 minutes
(réponse 429 avec un message en français à afficher tel quel). Le compteur repart à zéro après une connexion réussie.
