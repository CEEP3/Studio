# La Dernière Braise

**Dépôt :** [CEEP3/la-derniere-braise](https://github.com/CEEP3/la-derniere-braise)   **Jouer :**
<https://serveur.tail43c9a7.ts.net/la-derniere-braise/>

## Vision

On joue le forgeron, pas le héros. On forge des armes à la main, on tient la boutique, on recrute des aventuriers à
la taverne et on choisit leurs missions. Chaque arme et chaque héros ont un livre qui garde leur histoire ; la mort
est définitive. Ambiance médiévale fantastique chaleureuse : auberge, feu de camp, donjons.

Proposition de référence : `propositions/2026-12-22-forge-et-guilde.md` (validée le 22/12/2026).

## Public

Joueurs solo, sur téléphone (Android et iPhone) tenu en hauteur ; journées de jeu de 5 minutes.

## Technique

- HTML, CSS, JavaScript ; 3D avec Three.js (MIT, rangé dans le dépôt), dessins 2D en secours. PWA, hors ligne,
  appli Android (`construire/apk.sh`, clé hors dépôt).
- Moteur séparé de l'affichage, hasard à graine, partie enregistrée à chaque action (pas de retour en arrière).

## Contraintes

- Univers, noms, textes et sons originaux. Modèles 3D libres **CC0 seulement** (3D demandée par le patron humain le
  22/12/2026), sources dans `modeles/LISEZMOI.md` du dépôt.
- Jamais de partie bloquée : une recrue de secours et des missions répétables existent toujours.
- Le danger est annoncé avant le départ : une mort ne doit jamais sembler injuste.

## Consignes par rôle

- **Concepteur** : le choix « vendre ou équiper » reste le cœur ; ouvrir les systèmes un par un.
- **Design** : lumière du feu, tons chauds, tout à portée du pouce.
- **Logique** : équilibrage dans les données, moteur testable sans écran.
- **Son** : marteau, braises, auberge ; généré par WebAudio, coupable.
- **Testeur** : simulation de nombreuses journées + parcours Playwright en taille téléphone.

## Historique

- 22/12/2026 : proposition validée par le patron humain, titre choisi. Lot 1 (chapitre 1 : forge au doigt, boutique, guilde,
  mort définitive, crypte, cellier, 2 boss) fusionné (PR #1) et en ligne (port 3020, sonde Kuma n°18). À vérifier sur un
  vrai iPhone.
- 22/12/2026 : lot 2 (graphismes refaits, chapitre 2, acier, armures, apprentis, commandes, mentors) fusionné (PR #2) et
  en ligne ; les parties du lot 1 continuent.
- 22/12/2026 : 0.3.0 (affluence variable, forgeron, matériaux de quête, gemmes, runes à aura, grotte, crêtes et dragon)
  fusionnée (PR #3) et en ligne. Fluidité et affichage à vérifier sur un vrai iPhone.
- 22/12/2026 : 0.4.0 (navigation par onglets sans défilement, carte plein écran ; jeu plus dur : ennemis redoutables,
  lieux agités, convalescence, niveaux plus longs) fusionnée (PR #4) et en ligne. À vérifier sur un vrai iPhone.
- 23/12/2026 : lot 3, 0.5.0 (jeu en 3D, magie : bâtons et parchemins à tracer, chapitre 3, argent, morts-vivants, armes
  éveillées) fusionné (PR #5) et en ligne. Fluidité et chauffe à vérifier sur de vrais téléphones, surtout iPhone.
- 24/12/2026 : lot 4, 0.6.0 (mur des trophées, chapitre 4 et fin de l'histoire, mithril, vitrine, gouffre sans fond, compte
  joueur, appli Android) fusionné (PR #6) et en ligne ; annonce et publication « à-tester ». Idée du jeu : Obnivios.
  À vérifier : vrais téléphones, appli Android installée ; l'or s'accumule en fin de partie.
- 25/12/2026 : 0.6.1 (retour d'un joueur : plus de fer vers le 12e jour, sans doute la réserve pleine) fusionnée (PR #7) et
  en ligne : achat du métal depuis la forge, refus expliqués, réserve de départ à 16 places.
