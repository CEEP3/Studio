# Rempart lunaire

**Dépôt :** [CEEP3/rempart-lunaire](https://github.com/CEEP3/rempart-lunaire)   **Jouer :**
<https://serveur.tail43c9a7.ts.net/rempart-lunaire/>

## Vision

Un jeu de défense en couloirs, sur la Lune. Les Gloubs, de drôles de créatures gélatineuses, avancent sur
5 couloirs vers la base. On ramasse des cristaux d'énergie et on pose des robots sur la grille pour les arrêter.
Un jeu **long** : 5 chapitres de 10 niveaux, un atelier d'améliorations, 3 étoiles par niveau, puis un mode
héroïque, la Survie et un défi du jour.

Proposition de référence : `propositions/2026-12-20-rempart-lunaire.md` (validée le 20/12/2026).

## Public

Tout le monde, dès 8 ans : parties de 3 à 6 minutes, au doigt sur téléphone ou à la souris sur PC.

## Technique

- HTML, CSS, JavaScript sans dépendance, dessin sur canvas 2D (tout dessiné par le code, pas d'image achetée).
- PWA installable, marche hors ligne ; sauvegarde sur l'appareil (le compte du studio viendra au lot 4).
- Servi par le serveur CEEP3 (Docker + Caddy, port 3018), mis à jour à chaque modification de `main`.
- Moteur de jeu séparé de l'affichage : simulation sans écran pour tester l'équilibre de chaque niveau.

## Contraintes

- Mécanique du genre « défense en couloirs » connue, mais univers, noms, personnages, textes et visuels
  entièrement originaux. Aucune référence à un jeu existant.
- Lisible sur un petit téléphone en paysage ; en portrait, la grille tient en tournant l'écran.

## Consignes par rôle

- **Concepteur** : chaque chapitre apporte une règle nouvelle ; un seul nouvel élément par niveau.
- **Design** : style dessin animé, couleurs franches, robots ronds et sympathiques, Gloubs drôles, pas effrayants.
- **Logique** : moteur à pas fixe, déterministe (même graine = même partie), niveaux décrits en données.
- **Son** : sons générés par WebAudio, coupables.
- **Testeur** : simulation de chaque niveau avec un joueur robot (gagnable, pas trop facile) + Playwright.

## Historique

- 20/12/2026 : proposition validée, dépôt créé par le patron humain ; plan « jeu long » (5 chapitres, atelier,
  étoiles, héroïque, Survie, défi du jour) ajouté à la proposition. Lot 1 (chapitre 1 : 10 niveaux, 7 robots,
  6 Gloubs, boss, atelier) fusionné (PR #1) et en ligne le 20/12 (port 3018, sonde Kuma n°16). Nouveau décor en
  perspective demandé par le patron humain : PR #2. Plus vivant et plus clair (fiches, musique, barre d'avancement juste) :
  PR #3. Lots 2 et 3 (chapitres 2 à 5 : 40 niveaux, 17 robots, 15 Gloubs, 4 nouveaux boss), barres de vie des
  Gloubs et niveau 1-4 adouci (retours du patron humain) : PR #4, fusionnée et en ligne le 20/12.
