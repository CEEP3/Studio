# La Tablée

**Dépôt :** [CEEP3/la-tablee](https://github.com/CEEP3/la-tablee) (à créer par le patron humain)   **Jouer :**
<https://serveur.tail43c9a7.ts.net/la-tablee/>

## Vision

Des mini-jeux courts à plusieurs, chacun sur son téléphone : repas de famille, soirée entre potes, réveillon.
On rejoint un salon avec un code (comme le multijoueur de Ricochet), on s'affronte sur des dessins, des courses,
des quiz et des votes, et un tournoi de la soirée désigne le champion. Site ouvert à tous, sans compte.
Au moins 12 joueurs en même temps, jusqu'à 16.

Proposition de référence : `propositions/2026-12-20-la-tablee.md`.

## Ce qui existe

Lot 1 en relecture (pull request CEEP3/la-tablee#1) : salons jusqu'à 20 joueurs, grand écran, tournoi, trois
ambiances et **19 jeux**, dont Le Grand Prix (karts). Reportés : Les Enchères, Le Duel, la Course d'obstacles,
les équipes en dehors du mime.

## Technique

- HTML, CSS, JavaScript sans dépendance lourde ; PWA installable.
- Temps réel et salons sur le PocketBase du serveur (collections `tablee_*`, code serveur dans `serveur/`,
  copié par le déployeur), données effacées après 24 h. Pas de compte : jeton de salon.
- Servi par le serveur CEEP3 (Docker + Caddy, port 3017), mis à jour à chaque modification de `main`.

## Contraintes

- Mécaniques de jeux de soirée connues, mais noms, règles détaillées, textes et visuels originaux.
- Trois ambiances : Tout public (par défaut), Entre potes, Soirée (18+, rien d'explicite).
- Tout se joue au pouce, en portrait, sur un petit écran ; le grand écran (télé, PC) est facultatif.
- Le serveur fait foi : points, réponses et arrivées des courses sont vérifiés côté serveur.

## Consignes pour l'équipe

- **Concepteur :** une règle en une phrase par jeu, parties de 3 à 10 min ; contenus séparés par ambiance,
  faciles à relire ; viser le fou rire autant que la compétition.
- **Design :** gros boutons, couleurs franches, emoji des joueurs partout, podium animé ; lisible de loin en mode
  grand écran.
- **Logique :** l'hôte mène, le serveur vérifie ; reprise si un téléphone se met en veille ou si l'hôte part ;
  message clair si le serveur dort (extinction de nuit).
- **Son :** sons courts fabriqués dans le navigateur (bonne réponse, départ, arrivée, podium), coupables.
- **Testeur :** partie simulée à 16 navigateurs sur la préversion, puis essai sur vrais Android et iPhone.

## Historique

- 2026-12-20 : idée du patron humain (jeux de fêtes à 12 et plus), proposition rédigée et validée dans la
  conversation : site ouvert à tous, trois ambiances, 21 jeux prévus en trois lots.
- 2026-12-20 : ajout du Grand Prix (karts) à la demande du patron humain. Lot 1 produit d'un coup (19 jeux),
  simulation à 20 joueurs et parcours navigateur réussis ; pull request CEEP3/la-tablee#1.
- 2026-12-20 : lot 1 fusionné et en ligne sur `/la-tablee/` (sonde Kuma n°15). Le patron humain veut un Grand Prix
  en vraie vue de course : version 3D (caméra derrière ou dans le kart, volant à gauche, gaz/frein/objet à droite),
  pull request CEEP3/la-tablee#2.
- 2026-12-20 : Grand Prix 3D fusionné. Nouvelle demande du patron humain : la salle d'arcade (14 jeux de 1 à 20
  joueurs), proposition `propositions/2026-12-20-la-tablee-arcade.md`.
- 2026-12-20 : salle d'arcade fusionnée (PR #3). Demande suivante du patron humain : « toutes les idées » et de plus
  beaux graphismes. Arcade 2 : bowling en 3D, flipper redessiné, effets (confettis…) partout, Roule-boule, Pêche aux
  canards, Lancer d'anneaux, Course de chevaux, Bowling chacun son tour, Air hockey en duel et Ping-pong (40 jeux) ;
  pull request CEEP3/la-tablee#4.
- 2026-12-20 : arcade 2 fusionnée et en ligne (40 jeux). Publication « 🍽️ La Tablée » créée dans le forum à-tester
  (`discord/jeux/la-tablee.json`) et annonce dans #annonces, à la demande du patron humain.
- 2026-12-22 : vérification pour le 24 (40 jeux à 20 joueurs, soirée simulée de 38 minutes avec coupures sur l'adresse publique) ;
  correctif : un téléphone qui décroche juste avant le départ n'est plus écarté de la manche (CEEP3/la-tablee#6). Plus de fusion
  avant la soirée.
