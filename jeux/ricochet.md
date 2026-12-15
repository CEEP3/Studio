# Ricochet

**Dépôt :** [CEEP3/ricochet](https://github.com/CEEP3/ricochet)   **Jouer :** <https://serveur.tail43c9a7.ts.net/ricochet/>

## Vision

Une course de culture générale et de flair : partir d'une page Wikipédia et atteindre une page cible uniquement
par les liens des articles, en un minimum de clics et de temps. C'est rapide, rejouable à l'infini, et drôle à
plusieurs parce qu'on compare les chemins absurdes de chacun.

## Ce qui existe

- Partie rapide (facile, normal, expert ; 1, 3 ou 5 manches), Défi du jour, Défier un ami.
- Multijoueur en direct jusqu'à 8 dans un salon à code.
- Comptes facultatifs (pseudo et mot de passe, sans e-mail), XP, niveaux, monnaie « Liens », défis du jour et de
  la semaine, badges, boutique de cosmétiques, classements.

Le détail des règles et du score est dans le README du dépôt.

## Technique

- Trois fichiers statiques sans dépendance : `index.html`, `ricochet.css`, `ricochet.js`.
- Articles via l'API publique de Wikipédia en français, appelée depuis le navigateur.
- Servi par le serveur CEEP3 (`/ricochet/`, conteneur Caddy, port 3014), mis à jour tout seul après chaque fusion.
- Comptes (compte joueur unique du studio, voir `docs/compte-joueur.md`), progression, classements, amis et
  multijoueur en direct (collection `ricochet_salons`) dans PocketBase, sur le serveur. Code serveur dans le dossier
  `serveur/` du dépôt, installé dans PocketBase par le déployeur.
- GitHub Pages ne sert plus qu'une redirection vers le serveur (dossier `pages-redirection/`).

## Contraintes

- Rester sans dépendance et sans étape de construction.
- Le serveur de la maison est indispensable aux comptes, aux classements et au multijoueur : PC éteint, ils sont
  indisponibles (risque accepté par le patron humain). Le solo reste jouable.
- Les calculs du serveur (`serveur/pb_hooks/ricochet_logique.js`) doivent rester vérifiés : `serveur/outils/`.

## Consignes pour l'équipe

- **Concepteur :** le cœur du jeu, c'est la course. Les nouveautés doivent la rendre plus tendue ou plus drôle,
  pas la noyer sous les systèmes de progression.
- **Design :** les pages Wikipédia s'affichent dans le jeu ; les habillages (sépia, nuit, parchemin, terminal)
  doivent rester lisibles.
- **Logique :** tout calcul de gain se fait côté serveur (routes PocketBase de `serveur/`), jamais seulement dans
  le navigateur.
- **Son :** le jeu n'a pas de son pour l'instant. Toute proposition de son doit rester discrète et désactivable.
- **Testeur :** tester avec et sans compte, et en multijoueur avec plusieurs onglets.

## Pistes déjà évoquées

- Un salon public toujours ouvert où les manches s'enchaînent, que l'on rejoint en un clic sans code.

## Historique

- 2026-12 : fiche créée à l'ouverture du studio.
- 2026-12-08 : passage de Supabase à PocketBase et déménagement sur le serveur CEEP3 (https://serveur.tail43c9a7.ts.net/ricochet/), proposition
  `propositions/2026-12-08-ricochet-pocketbase.md` (PR ricochet n°1, 2, 3 et Studio n°7). Compte joueur unique du
  studio ; comptes et progression repris de Supabase (mots de passe compris) ; multijoueur en direct ; l'ancien lien
  GitHub Pages redirige et emporte les données de l'appareil. Supabase gardé deux semaines en secours.
- 2026-12-08 : cote plus juste et défi du jour sans triche, proposition `propositions/2026-12-08-ricochet-cote-et-triche.md`
  (idée #8, PR ricochet n°4 et n°5). Défis d'amis et parcours choisis = parties amicales sans cote (aussi sans compte),
  étiquette Classée/Amicale ; trajets du classement du jour envoyés seulement à qui l'a joué ; barème : victoire ≥ +2,
  abandon −20 réduit de 1 par clic (au plus un par 10 s) jusqu'à −10 ; bouton « Menu principal » en fin de partie.
- 2026-12-08 : préparation du lancement public (dossier de lancement, phase 5) : mention de licence Wikipédia sous chaque article, pages légales (`infos.html`, éditeur anonyme), pages du jeu servies aussi par Cloudflare Workers sur https://ricochet.ceep3.workers.dev (jouable la nuit sans compte). Pas d'appli Android, pas de domaine, pas de dons pour l'instant. PR n°6, 7 et 8.
- 2026-12-15 : temps limite par manche en multijoueur (durée et déclenchement au choix de l'hôte : dès le départ, ou quand 1, 2 ou 3 joueurs ont trouvé ; « hors temps » = 0 point), proposition `propositions/2026-12-15-ricochet-temps-limite.md` (PR ricochet n°10).
