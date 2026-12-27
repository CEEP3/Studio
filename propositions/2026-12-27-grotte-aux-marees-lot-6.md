Statut : refusé (« pas de défi du lundi », le patron humain veut un vrai jeu long à la Satisfactory, 27/12/2026)

## La Grotte aux marées, lot 6 : les défis entre amis
**Jeu :** La Grotte aux marées   **Proposé par :** patron IA (revue après le lot 5)

**Pourquoi :** une fois le phare rallumé, il ne reste que « faire grandir sa lumière ». Des défis courts, à comparer
avec ses amis du compte du studio, donnent une raison de revenir et de recommencer une grotte (les trois parties du
lot 5 servent justement à ça).

**Quoi :**
- **Défi de la semaine** : la même petite grotte de départ pour tout le monde (tirée au sort chaque lundi), un but
  précis (par exemple « 50 circuits ») et un chronomètre. On le joue dans une partie à part, sans toucher aux trois
  autres.
- **Classement entre amis** : le meilleur temps de chaque ami pour le défi de la semaine, visible dans le jeu.
- **Carnet de succès** (une quinzaine) : « passer une marée haute sans aucune machine noyée », « 100 objets par
  minute au Cœur », « rallumer le phare en moins de 3 h »… avec une petite médaille dans le menu.

**Comment :** grotte du défi tirée d'une graine (la carte et les gisements varient, les règles restent celles du
jeu) ; nouvelle route serveur `/api/grotte/defi` (envoyer son temps, lire celui des amis), collection fermée
`grotte_defis` avec vérifications (un temps par semaine et par joueur, temps plausible au vu du but) ; succès gardés
dans la partie et dans `user://`. Essais sur un PocketBase d'essai. Rôles : concepteur, logique, design, testeur.
**Effort :** moyen à gros.
**Coût :** 0 €.
**Risques :** un temps envoyé peut être truqué (le jeu tourne chez le joueur) : le serveur refuse les temps
impossibles, mais le classement reste « entre amis », pour le plaisir, sans récompense.
