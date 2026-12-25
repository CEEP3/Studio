Statut : réalisé (PR n°4 fusionnée le 25/12/2026, en ligne) ; validé (« C'est fusionné, continue », patron humain, 25/12/2026)

## La Grotte aux marées, lot 4 : le Phare englouti (une vraie fin) et les outils des grandes usines
**Jeu :** La Grotte aux marées   **Proposé par :** patron IA (revue après le lot 3)

**Pourquoi :** aujourd'hui, la partie s'arrête aux 10 lanternes, sur « la suite arrive avec le prochain lot ». Il manque
un but final qui donne envie de construire grand. Et quand l'usine grossit, il manque les outils que les joueurs de
jeux d'usine attendent : voir ses débits et recopier un bout d'usine.

**Quoi :**
- **Troisième galerie, le Phare englouti** (ouverte par les 10 lanternes) : un phare en ruine au fond de la grotte,
  sur des cases qui ne découvrent qu'aux **grandes marées** (une marée sur trois descend plus bas).
- **Nouvelle matière : le corail-lumière** (récolté seulement aux grandes marées), et deux recettes :
  **verre de mer** (nacre + corail) et **miroir du phare** (verre + plaques + lanterne).
- **Le but final : rallumer le phare** en lui livrant des miroirs par étapes (5 étapes, la lumière grandit à chaque
  étape et éclaire toute la grotte). Ensuite, partie libre avec un compteur « lumière du phare » à faire monter.
- **Tableau des débits** (touche T) : ce qui arrive au Cœur par minute, objet par objet, et les machines à l'arrêt
  (noyées, sans énergie, bloquées), avec un clic pour y aller.
- **Copier-coller** : sélectionner un rectangle de bâtiments (C), puis le poser ailleurs (V), avec le coût affiché.
- **Version Linux** à télécharger à côté du `.exe` (déjà prévue dans la fiche).

**Comment :** données et simulation (galerie 4, grandes marées dans `niveau_eau`, nouvelles recettes, objectif final
par étapes), décor du phare et sa lumière, panneau des débits dans `interface.gd`, copier-coller dans
`construction.gd` (avec annulation), export Linux dans le `Dockerfile`. Essais de simulation et de commandes comme
pour les lots précédents. Rôles : concepteur, design, logique, son (thème du phare), testeur.
**Effort :** moyen à gros (peut se couper en deux : 4a le phare, 4b débits + copier-coller).
**Coût :** 0 €.
**Risques :** les grandes marées changent le rythme connu des joueurs : à signaler clairement (annonce dans le
bandeau de la marée). Le copier-coller doit respecter les mêmes règles de pose (gisements, cases basses) que la pose
à la main.
