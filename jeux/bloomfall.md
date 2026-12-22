# Bloomfall

**Dépôt :** CEEP3/bloomfall   **Jouer (version web) :**
<https://serveur.tail43c9a7.ts.net/bloomfall/> ; Windows : `Bloomfall.exe` à la même adresse

## Vision

Un jeu **incrémental en 3D**, reposant. Une planète grise couverte de cendres, un petit robot jardinier, **Pousse**,
et un arrosoir. On reverdit le monde à la main, puis les machines prennent le relais, et enfin des **colons**
arrivent et bâtissent des villages. Ensuite on recommence sur d'autres planètes (prestige). On joue aussi **à
plusieurs** : une planète partagée en coopération, et des visites dans les jardins des amis. Mode « coin de
l'écran », herbier, météo et saisons, mode photo.

C'est le **premier jeu du studio pensé pour être vendu** : appli PC gratuite d'abord, puis Steam (5 à 8 €).

Proposition de référence : `propositions/2026-12-20-reverdir.md` (validée le 20/12/2026).

## Public

Tout le monde, dès 8 ans. Surtout les joueurs PC qui aiment les jeux reposants, qu'on laisse tourner. Durée visée
pour la version 1.0 : 20 à 25 h.

## Technique

- **Godot 4.8**, en GDScript. Image du serveur : `ceep3/godot:4.8` (mode d'emploi : `~/outils/godot/LISEZMOI.md`).
- **Versions** : Windows (`.exe`), Linux et web. La version web est servie par le serveur CEEP3 (Docker + Caddy,
  port 3019).
- **À plusieurs** : serveur de jeu Godot sans écran sur le serveur CEEP3 (WebSocket), jardins des amis dans
  PocketBase (compte joueur du studio). Pour Steam : GodotSteam.
- **Logique de jeu séparée de l'affichage**, pour qu'un joueur robot puisse simuler des heures de jeu.

## Contraintes

- Genre connu (incrémental, comme Moon Sweepers), mais univers, noms, personnages, textes et visuels entièrement
  originaux. Aucune référence à un jeu existant.
- Ressources gratuites et vendables seulement (CC0 : Kenney, Quaternius, Poly Haven), chacune notée dans
  `CREDITS.md`.
- Doit rester fluide sur un PC moyen, avec un réglage de qualité graphique.
- Steam : décision, compte et paiement (environ 100 $) au patron humain seul.

## Consignes par rôle

- **Concepteur** : toujours quelque chose à acheter. Chaque âge (main → machines → colons) change la façon de jouer.
  Courbes réglées avec le joueur robot.
- **Design** : low poly stylisé, belle lumière, contraste gris / couleur. Le monde doit changer à vue d'œil.
- **Logique** : simulation déterministe à pas fixe, données des améliorations dans des fichiers à part,
  MultiMesh pour la végétation.
- **Son** : ambiance douce, sons de nature qui reviennent avec la vie.
- **Testeur** : joueur robot (durées de chaque étape), captures sous `xvfb-run`, versions exportées qui démarrent.
- **Communication** : captures avant / après, Discord, puis page Steam.

## Historique

- 20/12/2026 : proposition validée par le patron humain (toutes les idées : colons, jeu à plusieurs tôt, jardins
  des amis, coin de l'écran, herbier, météo, mode photo). Nom choisi : Bloomfall (Seedfall déjà pris sur Steam).
  En attente de la création du dépôt `bloomfall`.
- 21/12/2026 : lot 1 fusionné et en ligne (PR n°1). Planète ronde, dix véhicules, Arche et animaux, villages, histoire et fin,
  jeu à plusieurs (six joueurs, code), salle d'arcade, première personne, voix off.
- 22/12/2026 : version 1.1, musique pendant la partie, carnet d'objectifs et alerte de nouvelle version (PR n°7).
