# L'Atelier des époques

**Dépôt :** CEEP3/atelier-des-epoques (à créer par le patron humain)   **Jouer :**
<https://ceep3.github.io/atelier-des-epoques/>

## Vision

Un jeu incrémental solo : faire grandir une civilisation du feu de camp jusqu'au lancement d'une fusée, invention
après invention. Se joue par petites touches sur téléphone, avec toujours un prochain objectif clair, et une
progression qui se voit dans le panorama.

Proposition de référence : `propositions/2026-12-03-jeu-incremental.md`.

## Ce qui existe

Rien encore : en préparation.

## Technique prévue

- HTML, CSS, JavaScript sans dépendance ni étape de construction ; PWA installable et hors ligne.
- Données de jeu (ressources, inventions, jalons, époques) dans un fichier séparé du moteur.
- Sauvegarde dans le navigateur + code d'export/import. Pas de compte dans la première version.
- Publication sur GitHub Pages par une action.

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
