Statut : réalisé (PR grotte-aux-marees n°7, lot 1 en ligne le 27/12/2026, version 0.7.0) ; validé (« Ok pour le lot 1 », patron humain, 27/12/2026)

## La Grotte aux marées, grand chantier lot 1 : le moteur des grandes usines et le Grand Phare
**Jeu :** La Grotte aux marées   **Proposé par :** patron IA   **Suite de :** `2026-12-27-grotte-aux-marees-grand-chantier.md`

**Pourquoi :** avant d'ajouter des dizaines d'heures de contenu, il faut un jeu qui tienne des usines énormes et un
vrai but final. Ce lot pose les fondations ; il est jouable à sa sortie (une nouvelle partie « Grand chantier »).

**Quoi (pour le joueur) :**
- **Nouvelle partie « Grand chantier »** dans le menu, à côté de la grotte actuelle (qui reste jouable telle quelle).
- **Une grotte bien plus grande** (environ 4 fois l'actuelle pour ce lot, prévue pour grandir jusqu'à 10 fois),
  découpée en zones : seule la zone autour du joueur est dessinée en détail, le reste continue de produire.
- **Le Grand Phare** au centre de la grotte, à reconstruire en **8 phases** ; ce lot rend jouables la **phase 1 et
  le palier 1** (les suivants arrivent aux lots 2 à 6).
- **Le Socle du phare (comme le HUB)** : on y paie des pièces pour débloquer des **jalons au choix** (foreuse, four,
  coffres, filaments, moulins…), dans l'ordre qu'on veut.
- **Plus de machines sans ralentir** : objectif 3 000 machines à 60 images/s sur Windows, et fluide dans le navigateur.
- **Sauvegarde compacte** (beaucoup plus petite), toujours dans les trois parties et le compte en ligne.

**Comment :** simulation par zones et par lots de machines (plus de calcul case par case), dessin des machines
identiques en une fois (« MultiMesh »), essai de charge automatique avec 3 000 machines ; nouvelle carte générée à
partir d'un plan dessiné à la main ; données des paliers et jalons dans `donnees.gd`.
Rôles : logique (moteur), concepteur (palier 1, jalons), design (Grand Phare, Socle), testeur (essai de charge).
**Effort :** gros (une à deux sessions).   **Coût :** 0 €.
**Risques :** les parties actuelles ne passent pas dans le Grand chantier (elles restent jouables dans leur grotte) ;
si le navigateur ne tient pas 3 000 machines, la version Windows reste la version principale.
