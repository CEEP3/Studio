# L'Atelier des époques

**Dépôt :** [CEEP3/atelier-des-epoques](https://github.com/CEEP3/atelier-des-epoques)   **Jouer :**
<https://serveur.tail43c9a7.ts.net/atelier-des-epoques/>

## Vision

Un jeu incrémental solo : faire grandir une civilisation du feu de camp jusqu'au lancement d'une fusée, invention
après invention. Se joue par petites touches sur téléphone, avec toujours un prochain objectif clair, et une
progression qui se voit dans le panorama.

Proposition de référence : `propositions/2026-12-03-jeu-incremental.md`.

## Ce qui existe

Palier 1 (en ligne) : Préhistoire, Antiquité et Moyen Âge jouables. 11 métiers, 12 bâtiments,
29 inventions, 20 jalons, 3 grands chantiers, caravanes, 6 événements, panorama animé qui grandit avec la
partie (vue zoomée sur le feu au début), sons synthétisés, sauvegarde avec code d'export, gains hors ligne
(8 h maximum), appli installable et hors ligne. Outils : `npm test` et `npm run sim` (joueur robot).

Repères d'équilibrage (joueur robot) : Préhistoire ≈ 11 min, Antiquité ≈ 28 min, Moyen Âge ≈ 31 min.

À faire (paliers 2 et 3) : Renaissance, Révolution industrielle, événements de ces époques, puis Ère électrique,
Ère numérique, Ère spatiale, fusée et nouvelle ère (Reliques).

## Technique

- HTML, CSS, JavaScript sans dépendance ni étape de construction ; PWA installable et hors ligne.
- Données de jeu (ressources, inventions, jalons, époques) dans un fichier séparé du moteur.
- Sauvegarde dans le navigateur + code d'export/import. Pas de compte dans la première version.
- Servi par le serveur CEEP3 (Docker + Caddy), mis à jour à chaque modification de `main`.

## Contraintes

- Concept, textes et graphismes originaux : aucun nom, texte ou visuel repris d'un jeu existant.
- Tout doit rester agréable au pouce, sur un petit écran, en portrait.
- Les gains hors ligne sont plafonnés à 8 heures.

## Consignes pour l'équipe

- **Concepteur :** chaque époque apporte une mécanique à elle, pas seulement de plus gros chiffres. Courbes de
  coûts réglables dans le fichier de données ; viser une première époque bouclée en 20 à 30 minutes.
- **Design :** le panorama est la récompense visuelle : il doit changer à chaque grande invention. Interface en
  une colonne, gros boutons, nombres lisibles (1,2 k ; 3,4 M).
- **Logique :** boucle à pas fixe, sauvegarde régulière et à la fermeture, outil de simulation en ligne de
  commande pour l'équilibrage.
- **Son :** crépitement du feu, petit son d'invention et de Grand Bond ; coupé par défaut.
- **Testeur :** simuler plusieurs heures de jeu, vérifier la sauvegarde, l'export/import et l'affichage sur
  téléphone.

## Historique

- 2026-12-03 : idée #1 envoyée depuis le QG ; piste B choisie et validée par le patron humain.
- 2026-12-03 : palier 1 livré, testé dans un navigateur sur PC et téléphone, fusionné et mis en ligne par le
  patron humain ; publication Discord dans le forum à-tester et annonce.
- 2026-12-08 : déménagement sur le serveur CEEP3 (https://serveur.tail43c9a7.ts.net/atelier-des-epoques/) ; l'ancien lien GitHub Pages redirige et emporte la partie
  enregistrée dans le navigateur. Annonce Discord et message dans la publication du forum à-tester.
- 2026-12-08 : bug corrigé (hors ligne) : au ménage de ses anciennes versions, l'appli effaçait aussi les copies hors
  ligne des autres applis de la même adresse (Rift Vault, Coach volley), qui ne s'ouvraient plus sans internet. Testé sans
  internet dans un vrai navigateur, fusionné par le patron humain.
- 2026-12-09 : retours du patron humain (proposition `2026-12-09-atelier-ameliorations-retours.md`, 5 points validés) :
  répartition rapide −10…+10 / Max / « Répartir les libres » et construction par lots (PR n°7), évolution des
  bâtiments (n°8), correctif de cache du Caddyfile (n°9), événements avec bonus et malus affichés, parades (n°10),
  fiches d'histoire « Le saviez-vous ? » et Carnet d'histoire, 99 fiches dont les faits délicats ont été vérifiés sur
  internet (n°11), Renaissance (n°12) et Révolution industrielle (n°13). Tout fusionné et en ligne (atelier-v1.7).
  Reste le palier 3 (Ère électrique, Ère numérique, Ère spatiale), à détailler et valider.
- 2026-12-09 (nuit) : palier 3 (Ère électrique, Ère numérique, Ère spatiale, fusée et Reliques, PR n°14) et variantes
  de nouvelle ère, 3 faits corrigés, correctif d'un blocage de savoir à la Révolution industrielle (n°15). Fusionnés,
  en ligne (atelier-v1.9). Les 5 points des retours sont faits. Annonce Discord publiée
  (`annonces/2026-12-09-atelier-grande-mise-a-jour.md`).
