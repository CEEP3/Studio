# Images et vidéos de la vitrine

Un dossier par projet (`<id>` de `../projets.js`). Toutes les images sont de **vraies captures** des jeux en ligne,
prises le 29/12/2026 sur le serveur :

- jeux web : Playwright (image Docker `mcr.microsoft.com/playwright`), PC en 1280 × 720, téléphone en 390 × 844 ;
  vidéos enregistrées par Playwright puis découpées et converties en H.264 (`clip.mp4`, sans son, 12 à 20 s) ;
- Bloomfall : version web dans le navigateur (rendu logiciel), cinématique, vaisseau et arrivée sur la planète ;
- La Grotte aux marées : mode `capture` du jeu (`godot -- capture …`) et `--write-movie` de Godot, sous `xvfb-run` ;
- L'Atelier des époques : parties avancées produites par le joueur robot (`node outils/simulation.mjs --arret <min> --sortie …`) ;
- Rift Vault : les illustrations des cartes (Riot Games) sont floutées ; Coach volley : captures du site de l'appli.

Garder des fichiers légers : JPEG qualité ~80, vidéos `-crf 28` à `30`, `-movflags +faststart`.
La première image de `medias` sert d'affiche (galerie, fiche, projets voisins) : sans texte incrusté au milieu.
