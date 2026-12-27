Statut : réalisé (PR n°5 fusionnée le 27/12/2026, en ligne) ; validé (« Ok pour le lot 5, continue », patron humain, 25/12/2026)

## La Grotte aux marées, lot 5 : le confort des longues parties
**Jeu :** La Grotte aux marées   **Proposé par :** patron IA (revue après le lot 4)

**Pourquoi :** le jeu a maintenant un début, un milieu et une fin. La grotte fait 57 rangées : on s'y perd, on attend
les grandes marées, et un nouveau joueur ne sait pas toujours où aller. Ce lot rend les longues parties plus agréables,
sans nouvelle règle à apprendre.

**Quoi :**
- **Mini-carte** (coin en bas à droite) : galeries ouvertes, bâtiments, machines à l'arrêt en rouge, eau qui monte ;
  un clic dessus y emmène la caméra.
- **Vitesse du jeu** : ×1, ×2, ×3 (touche F ou bouton), pour ne pas attendre la marée suivante. La pause reste sur Échap.
- **Guide de l'objectif** : une petite flèche lumineuse au sol vers l'endroit utile (gisement libre, galerie à
  ouvrir, phare), qu'on peut couper dans le menu.
- **Trois emplacements de sauvegarde** (en plus de la sauvegarde en ligne), pour essayer une autre usine sans perdre
  la sienne.
- **Taille du texte** réglable dans le menu (normal, grand), pour les petits écrans et les jeunes joueurs.

**Comment :** mini-carte dessinée par le code (une image refaite deux fois par seconde) dans `interface.gd` ;
vitesse = plusieurs pas de simulation par image (la simulation reste à pas fixe) ; flèche dans `monde.gd` ;
emplacements `user://partie-1.json`… avec la partie actuelle reprise dans le premier ; thème de l'interface à deux
tailles. Rôles : design, logique, testeur.
**Effort :** moyen.
**Coût :** 0 €.
**Risques :** la vitesse ×3 demande trois fois plus de calcul : à vérifier sur un petit PC et dans le navigateur (on la
limite à ×2 si c'est trop lourd).
