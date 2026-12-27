Statut : en cours ; validé (« Vasy », patron humain, 26/12/2026) ; partie A en ligne (1.9, 27/12/2026) ; partie B construite (bloomfall, pull request n°16), en attente de son essai

## Bloomfall : une vraie gestion de population à l'arrivée des colons
**Jeu :** Bloomfall   **Proposé par :** patron humain (« Le jeu se finit trop rapidement, vois si tu peux rajouter de la vraie
gestion de population à l'arrivée des colons »), rédigé par le patron IA et le concepteur

**Pourquoi :** les premiers colons arrivent vers 1 h 43, et la fin est possible environ 40 minutes plus tard (joueur robot). Entre les
deux, il n'y a presque rien à décider : on choisit un seul métier par village, puis tout avance seul. Les colons ne mangent pas, ne
manquent de rien et ne partent jamais. La planète passe de 30 % à 65 % en 50 minutes grâce aux drones.

**Quoi, partie A : la population**
- **Répartir les habitants** : dans chaque village, on place soi-même les colons (boutons − et +) entre agriculteurs, bâtisseurs,
  jardiniers, **puisatiers** (l'eau) et **chercheurs**. Un bouton « Équilibrer » le fait pour qui préfère.
- **Quatre besoins** : manger, boire, être logé, vivre dans un bel endroit (arbres et animaux autour). La nourriture et l'eau sont
  vraiment consommées chaque minute.
- **Le bonheur** du village, de 0 à 100 %. Heureux : ils travaillent plus vite. Malheureux : ils ralentissent, puis certains
  remontent au Semeur. Personne ne meurt, et un village ne se vide jamais entièrement.
- **Réveiller des colons** : le Semeur ne les envoie plus tout seul. On choisit combien, dans quel village, et quand. En réveiller trop
  vite crée une vraie pénurie.
- **Le registre devient un tableau de bord** : population, réserves, ce qu'on gagne ou perd par minute, et le village qui a un problème.

**Quoi, partie B : le long terme**
- **La recherche** : une douzaine de découvertes, faites par les chercheurs (irrigation, serres, maisons hautes, ateliers…).
- **La cendre profonde** : à partir de 45 %, une partie de la planète résiste aux drones ; ce sont les jardiniers des villages qui la
  réveillent. La fin dépend donc des colons.
- **Le grand jardin demande une vraie civilisation** : plus d'habitants, des découvertes et un bon niveau de bonheur.
- **De petits événements** où l'on choisit : sécheresse, tempête de cendre, fête des récoltes, voyageurs.

**Durée visée :** environ 4 h à 4 h 30 pour la fin, au lieu de 2 h 25 (dont 2 h à 2 h 30 avec les colons). Mesurée avec le joueur robot,
puis réglée avec l'avis du patron humain.

**Comment :** logique dans `village.gd`, `economie.gd` et un nouveau script de population ; registre et écran du village refaits en papier
crème ; synchronisation à plusieurs ; carnet de Pousse complété ; joueur robot qui gère sa population. Rôles : concepteur, logique,
design, testeur. À construire après la mise en ligne de la pull request n°12 (amis et cadeaux).
**Effort :** gros, en deux mises à jour (A puis B). La durée n'augmente vraiment qu'avec la partie B.
**Coût :** 0 €.
**Risques :** trop de gestion peut casser le calme du jeu, d'où le bouton « Équilibrer » et des pénuries lentes. Les parties en cours
gardent leurs villages, avec des réserves de départ ; celles qui ont déjà vu la fin la gardent.
