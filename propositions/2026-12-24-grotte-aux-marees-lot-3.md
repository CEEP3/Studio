Statut : réalisé (PR n°3 fusionnée le 25/12/2026, en ligne) ; validé (« C'est fusionné, continue », patron humain, 24/12/2026)

## La Grotte aux marées, lot 3 : le compte joueur et les colis entre amis
**Jeu :** La Grotte aux marées   **Proposé par :** patron IA

**Pourquoi :** retrouver sa grotte sur un autre PC (ou dans le navigateur), et jouer « ensemble » sans être connectés
en même temps : on envoie à un ami ce que son usine ne sait pas encore faire.

**Quoi :**
- **Compte joueur du studio** (le même que Ricochet ou Bloomfall : pseudo et mot de passe) dans le menu.
- **Sauvegarde en ligne** automatique quand on est connecté ; au lancement sur un autre appareil, on propose de
  reprendre la partie en ligne.
- **Amis** : les amis du compte du studio, communs à tous les jeux.
- **Quai des colis** (touche 0, débloqué avec la Galerie du Fer) : tout ce qu'on lui envoie part chez l'ami choisi,
  même s'il n'est pas connecté. Il le reçoit dans le Cœur de sa grotte à son prochain passage. On ne peut envoyer
  qu'à un ami qui nous a ajouté aussi (pas de colis non désirés).

**Comment :** routes serveur `/api/grotte/…` dans PocketBase (collections fermées `grotte_parties` et `grotte_colis`,
vérifications et limites côté serveur), module `compte.gd` sur le modèle de Bloomfall, essais sur un PocketBase
d'essai (jamais celui du serveur). Rôles : logique, design, testeur.
**Effort :** moyen.
**Coût :** 0 €.
**Risques :** le serveur s'éteint la nuit (2 h 30 → 12 h 30) : la sauvegarde en ligne et les colis attendent
simplement son retour ; la partie reste toujours gardée sur l'appareil.
