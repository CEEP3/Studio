Statut : en attente

## Terres inconnues : un jeu incrémental d'exploration
**Jeu :** nouveau jeu   **Proposé par :** patron humain, rédigé par le patron IA
**Idée d'origine :** #1 https://github.com/CEEP3/Studio/issues/1

**Pourquoi :** un jeu incrémental solo se joue par petites touches, sur téléphone, quelques minutes plusieurs fois
par jour, et donne le plaisir de voir quelque chose grandir. Ce qui fait tenir ce genre de jeu, c'est d'avoir
toujours un prochain objectif clair et de voir la progression à l'écran, pas seulement des chiffres qui montent.
Ici, la progression se voit sur une carte qui se dévoile, dans l'esprit d'exploration qu'aime le groupe.

**Quoi :** on dirige une guilde de cartographes.
- **Au début**, on touche la carte pour explorer les cases autour du camp : chaque case révélée (forêt, rivière,
  montagne, ruines…) rapporte des ressources (bois, vivres, savoir).
- **Puis on automatise** : on recrute des éclaireurs qui explorent seuls, on bâtit des avant-postes qui
  produisent, on améliore les instruments (boussole, longue-vue) qui accélèrent tout.
- **Les objectifs** : les « contrats de la Guilde », une suite de missions courtes et variées (« atteindre la
  côte », « trouver 3 ruines », « nourrir 10 éclaireurs ») qui débloquent les nouveautés une par une et servent
  de fil rouge. Plus des succès à collectionner.
- **La relance (prestige)** : quand le continent est cartographié, on embarque vers un nouveau continent généré
  au hasard, avec un bonus permanent (cartes anciennes) et de nouveaux biomes et règles.
- **Hors ligne** : en revenant, on récupère ce que les éclaireurs ont trouvé en notre absence (plafonné, pour
  donner envie de revenir sans obliger à le faire).

Deux autres pistes possibles si celle-ci ne plaît pas (le patron humain peut répondre « plutôt B » ou « plutôt C ») :
- **B. L'Atelier des époques** : partir d'un feu de camp et faire avancer une petite civilisation d'invention en
  invention jusqu'à l'espace ; objectifs = inventions à débloquer.
- **C. Le Jardin sous verre** : faire pousser un écosystème dans un terrarium (plantes, insectes, pluie) ;
  objectifs = espèces à faire apparaître et équilibres à trouver.

**Comment :**
- Jeu web statique (HTML, CSS, JavaScript, sans dépendance), publié sur GitHub Pages, installable en appli (PWA)
  et jouable hors ligne. Carte et pixel art générés par le code.
- Sauvegarde automatique dans le navigateur, plus un code d'export et d'import pour changer d'appareil. Pas de
  Supabase dans la première version (aucun compte nécessaire).
- Rôles : concepteur (courbes de progression, contrats, équilibrage du prestige), logique (boucle, sauvegarde,
  gains hors ligne), design (carte, interface au pouce), son (quelques bruitages discrets, désactivables),
  testeur (équilibrage sur plusieurs heures simulées, sauvegarde).
- Nom de dépôt proposé : `terres-inconnues` (adresse `https://ceep3.github.io/terres-inconnues/`).

**Effort :** gros, à découper. Première version jouable (un continent, 3 ressources, une vingtaine de contrats,
le prestige) en quelques sessions ; nouveaux continents et biomes ensuite.

**Coût :** 0 €.

**Risques :**
- L'équilibrage est le vrai travail d'un jeu incrémental : trop lent, on s'ennuie ; trop rapide, on a tout vu en
  une soirée. Il faudra des retours de joueurs (Discord) et des réglages.
- L'idée laisse le choix du thème : la piste retenue ici est un pari, à confirmer par le patron humain (ou à
  remplacer par B ou C).
- La sauvegarde dans le navigateur peut être effacée (nettoyage, navigation privée) : d'où le code d'export.
- Si le patron valide, il faudra qu'il crée le dépôt GitHub vide et active **Settings → Pages → Source : GitHub
  Actions**.
