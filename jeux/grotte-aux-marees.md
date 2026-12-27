# La Grotte aux marées (titre provisoire)

**Dépôt :** CEEP3/grotte-aux-marees   **Jouer :**
<https://serveur.tail43c9a7.ts.net/grotte-aux-marees/> ; Windows : `.exe` à la même adresse

## Vision

Un **jeu d'usine en 3D** (genre « Satisfactory », mais original), dans une **grotte marine**. On fait pousser des
filaments lumineux qui servent de tapis, on installe des machines (champignons-cornues en laiton, moulins à
marée) et on automatise des chaînes de production de plus en plus longues pour ouvrir de nouvelles galeries.

**La règle qui rend le jeu unique : la marée.** Toutes les quelques minutes, la mer entre puis ressort de la grotte.
Les cases basses, inondées à marée haute, sont les plus riches en minerai, et les moulins à marée y produisent
l'énergie. Le joueur choisit sans cesse : construire en bas (riche, mais noyé une partie du temps) ou en hauteur
(sûr, mais loin et moins rentable).

Proposition de référence : `propositions/2026-12-24-jeu-usine.md` (version C validée en 3D le 24/12/2026).

## Public

Joueurs **PC** (souris et clavier) qui aiment construire, optimiser et regarder une usine tourner toute seule.
Dès 10 ans. Steam envisageable plus tard.

## Technique

- **Godot 4.8**, en GDScript, image du serveur `ceep3/godot:4.8` (mode d'emploi : `~/outils/godot/LISEZMOI.md`),
  même chaîne que Bloomfall.
- **3D en vue de dessus inclinée** (caméra qu'on déplace, tourne et zoome), construction sur une grille.
- **Versions** : Windows (`.exe`) d'abord, Linux et web ensuite. Version web servie par le serveur CEEP3 (Docker + Caddy,
  port libre proposé : 3021).
- **Simulation séparée de l'affichage**, à pas fixe (10 tics/s) : un tapis est une file avec un débit (on ne
  calcule pas chaque objet un par un), une machine = recette + réserves d'entrée et de sortie. Affichage des
  objets par MultiMesh.
- **Hors ligne** : au retour, débit de la chaîne (son goulot) × temps écoulé.
- Sauvegarde sur l'appareil ; compte joueur du studio (PocketBase) et extension « Colis » plus tard.

## Contraintes

- Genre connu, mais univers, noms, machines, textes et visuels entièrement originaux. Aucune référence à
  Satisfactory ni à un autre jeu.
- Se distinguer de Bloomfall (lui aussi en 3D Godot) : grotte sombre et lumineuse, pas de planète verte ; usine
  placée à la main, pas de chiffres qui montent tout seuls.
- Ressources gratuites et vendables seulement (CC0), notées dans `CREDITS.md`.
- Fluide sur un PC moyen, avec un réglage de qualité graphique.
- Constructions et essais lourds : `--cpus 4`, un à la fois (le processeur du serveur chauffe).

## Consignes par rôle

- **Concepteur** : la marée doit rester lisible (compte à rebours, aperçu de la zone inondée). Chaque nouvelle
  galerie apporte un nouveau minerai ou une nouvelle contrainte. Les 10 premières minutes doivent être
  limpides : une mine, un tapis, un four.
- **Design** : fond bleu nuit et charbon, filaments turquoise phosphorescents, cuivre et ambre, spores lumineuses,
  eau qui brille. Le sens du flux se voit par des points lumineux qui circulent, jamais par la couleur seule.
- **Logique** : simulation déterministe, données des machines et recettes dans des fichiers à part, raccourcis
  clavier (R tourner, Suppr, copier-coller d'une zone), annuler.
- **Son** : gouttes, ressac, bourdonnement doux des machines ; la marée s'entend venir.
- **Testeur** : joueur robot pour les durées, captures sous `xvfb-run`, `.exe` qui démarre.
- **Communication** : captures marée basse / marée haute.

## Lot 1 (proposé)

Une petite grotte, la marée qui monte et descend, un minerai, une mine, des filaments-tapis tracés à la souris,
un four, un coffre, un moulin à marée. Pose, rotation, suppression, annuler, sauvegarde et calcul hors ligne.
Export Windows et web.

## Historique

- 24/12/2026 : version C (« La Grotte aux marées ») validée en 3D par le patron humain, surtout pour PC. En attente
  de la création du dépôt `grotte-aux-marees`.
- 24/12/2026 : dépôt créé par le patron humain. Lot 1 prêt en pull request (PR n°1) : grotte 3D, marée, filaments,
  six bâtiments, énergie, objectifs, sauvegarde et absence, versions web et Windows.
- 24/12/2026 : lot 1 fusionné (PR n°1) et installé sur le serveur (port 3021, route `/grotte-aux-marees/`, sonde Kuma n°19).
- 24/12/2026 : lot 2 en pull request (PR n°2) : Galerie du Fer et Lagune de nacre, fer, nacre, circuits, lentilles,
  lanternes de marée, répartiteur, assembleur, nasse (ne travaille qu'à marée haute), sons et musique.
- 24/12/2026 : lot 2 fusionné (PR n°2) et en ligne (version 0.2.0, mise à jour par le déployeur).
- 24/12/2026 : lot 3 en pull request (PR n°3) : compte joueur, sauvegarde en ligne, amis, quai des colis.
- 25/12/2026 : lot 3 fusionné (PR n°3) et en ligne (version 0.3.0) ; code serveur copié dans PocketBase, reparti sans erreur.
- 25/12/2026 : lot 4 en pull request (PR n°4) : Phare englouti (fin en 5 étapes), grandes marées, corail, verre,
  miroirs, tableau des débits, copier-coller, version Linux.
- 25/12/2026 : lot 4 fusionné (PR n°4) et en ligne (version 0.4.0, avec `GrotteAuxMarees.x86_64` pour Linux). Lot 5 proposé.
- 25/12/2026 : lot 5 en pull request (PR n°5) : mini-carte, vitesse ×1 à ×3, flèche-guide, trois parties, taille du texte.
- 27/12/2026 : lot 5 fusionné (PR n°5) et en ligne (version 0.5.0). Lot 6 (défis entre amis) proposé.
- 27/12/2026 : lot 6 refusé (« vraiment un jeu comme Satisfactory »). Grand chantier validé en première personne ; lot 0 (la première personne) en pull request (PR n°6, version 0.6.0).
- 27/12/2026 : lot 0 fusionné et en ligne (0.6.0). Lot 1 du grand chantier fusionné et en ligne (PR n°7, 0.7.0) : Grand chantier (grotte 4 fois plus grande, Grand Phare en 8 phases, Socle et jalons), moteur des grandes usines (image de 98 à 9 ms), sauvegarde compacte.
- 27/12/2026 : lot 2 du grand chantier proposé (paliers 1 à 3, pureté, filaments Mk2-Mk3, fusionneur, étages).
- 27/12/2026 : lot 2 du grand chantier validé, en pull request (PR n°8, version 0.8.0) : phases 2 et 3 du Grand Phare, paliers 2 et 3 (11 jalons), pureté des gisements, filaments Mk2 et Mk3 (retracer une ligne l'améliore), constructeur, fusionneur, passerelle (croisement sur une case, pas de vrais étages), poutres, rotors, cadres de nacre.
