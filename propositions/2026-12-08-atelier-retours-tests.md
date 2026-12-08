Statut : point 5 validé le 8 décembre 2026 par le patron humain et réalisé (branche `plus-de-clic` du jeu, pull request à ouvrir) ; points 1 à 4 en attente (les points 1 et 4 attendent aussi l'accord sur l'arbre et la liste des époques)

## L'Atelier des époques : améliorations après les premiers tests

**Jeu :** L'Atelier des époques   **Proposé par :** patron humain (retours des testeurs), rédigé par le patron IA et le concepteur

**Retours des tests :** les 3 époques bouclées en 42 minutes environ. Les testeurs aiment l'ambiance et la gestion.
Ce qui gêne le plus : il faut cliquer une unité à la fois.

**Ordre demandé :** 5, puis 1, puis 3, puis 2, puis 4. Il tombe bien : les nouvelles époques (4) réutiliseront les
chaînes d'évolution (1), les événements (3) et les fiches culturelles (2).

| Point | Effort | Estimation | Coût |
| --- | --- | --- | --- |
| 5. Plus de clic unité par unité | petit | 1 session, pull request le jour même | 0 € |
| 1. Bâtiments qui évoluent | moyen | 2 sessions une fois l'arbre validé | 0 € |
| 3. Événements bonus / malus | petit à moyen | 1 à 2 sessions | 0 € |
| 2. Fiches culturelles | moyen | 2 sessions (écriture + vérification des faits) | 0 € |
| 4. Nouvelles époques | gros | environ 2 sessions par époque, soit environ 10, en 2 livraisons | 0 € |

Une session, c'est une passe de travail du studio (code, test dans un navigateur, pull request). Chaque point arrive
sous forme de pull request : rien ne se met en ligne tant que le patron humain ne l'a pas fusionnée.

---

### 5. Ne plus cliquer une unité à la fois

**Ce qui existe déjà :** pour les métiers, des boutons −, + et +5. Pour les bâtiments, les tranches de chantier et
les caravanes, un seul exemplaire par clic.

**Quoi :**
- **Métiers :** une rangée −10, −5, −1, la valeur, +1, +5, +10. On peut aussi **toucher la valeur pour la saisir**
  (clavier numérique sur téléphone). Plus deux boutons : **« Max »** (tous les habitants libres dans ce métier) et
  **« 0 »** (tous les retirer).
- **« Tout répartir »** en haut de l'onglet Tribu : répartit les habitants sans métier selon les proportions
  actuelles. S'il n'y a encore personne, il les partage à égalité entre les métiers de base.
- **Bâtiments :** à côté de « Bâtir », un bouton **« ×5 »** et un bouton **« Max »**, qui affiche combien on peut en
  bâtir (« Max (3) »). Le coût augmente à chaque exemplaire : le bouton affiche le coût total avant de cliquer.
- **Grands chantiers :** « Financer tout ce qu'on peut ».
- Sur petit écran, les boutons restent assez gros pour le pouce. Si la ligne est trop chargée, −10/−5 et +5/+10
  passent sur une deuxième ligne.

**Comment :** la logique (`assigner` et `construire` acceptent déjà un nombre, ou presque), le design (disposition
au téléphone), le testeur. Pas de son ni de concepteur.

**Risques :** aucun pour l'équilibrage, le jeu va juste plus vite. Les 42 minutes vont sans doute baisser un peu.

---

### 1. Faire évoluer les bâtiments d'une époque à l'autre

**Quoi :**
- Chaque bâtiment appartient à une époque et fait partie d'une **chaîne** (logement, stockage, nourriture, savoir).
- Quand le bâtiment de l'époque suivante d'une chaîne est débloqué, **l'ancien disparaît de la liste de
  construction**. Ceux déjà bâtis restent, avec un bouton **« Améliorer »** (et « Tout améliorer ») qui les
  transforme en leur équivalent moderne, contre un peu de la ressource propre à la nouvelle époque.
- Améliorer coûte **moins cher que bâtir du neuf** (environ 60 %), pour que ce soit le bon réflexe.
- La liste « Bâtir » ne montre plus que l'époque en cours, et une ligne discrète « 6 huttes à améliorer ».

**L'arbre proposé** (les noms en *italique* sont nouveaux ; les coûts sont indicatifs et seront réglés avec le
joueur robot) :

| Chaîne | Préhistoire | Antiquité | Moyen Âge |
| --- | --- | --- | --- |
| Logement | 🛖 Hutte (+2) | 🏠 Maison en briques (+4) | 🏘️ Maison de pierre (+6) |
| Stockage | 🧺 Remise + 🏚️ Grenier | 🏛️ Entrepôt (stocke tout) | 🏬 Halle |
| Nourriture | 🌱 Champ (+0,35/s) | 🌾 *Champ irrigué* (+0,8/s) | 🌬️ Moulin (+1,6/s) |
| Savoir | 🗿 Pierre gravée | 📚 Bibliothèque | 📖 *Scriptorium* (+savoir conservé, +copistes) |
| Commerce | – | – | 🐪 Relais de caravanes |

Améliorations et ressource de l'époque :

| Amélioration | Débloquée par | Coût indicatif d'une amélioration |
| --- | --- | --- |
| Hutte → Maison en briques | Briques cuites | pierre + un peu de bronze |
| Maison en briques → Maison de pierre | Le fer | pierre + fer |
| Remise / Grenier → Entrepôt | Mathématiques | pierre + bronze |
| Entrepôt → Halle | Monnaie | bois + or |
| Champ → Champ irrigué | Irrigation | bronze |
| Champ irrigué → Moulin | Moulin à eau | bois + fer |
| Pierre gravée → Bibliothèque | Philosophie | pierre + bronze |
| Bibliothèque → Scriptorium | Monastères | pierre + or |

**Une décision à prendre (recommandation : la première) :**
- **Recommandé :** l'ancien bâtiment disparaît **quand son successeur est débloqué**, en général dès la première
  ou la deuxième invention de l'époque. Sans ça, juste après le Grand Bond, on ne pourrait plus loger personne
  tant qu'on n'a pas inventé les Briques cuites : la partie serait bloquée.
- **À la lettre :** tout ce qui est d'une époque passée disparaît au Grand Bond. Il faudrait alors que le
  successeur soit débloqué gratuitement par le Grand Bond lui-même (on perd un peu le plaisir de l'invention).

**Le nom « maison en torchis » :** nous gardons « Maison en briques », déjà liée à l'invention Briques cuites. Si
vous préférez « torchis », c'est un simple changement de nom.

**Comment :** le concepteur (chaînes, coûts, effet sur la durée), la logique (évolution, jalons qui comptent les
bâtiments améliorés, sauvegardes existantes conservées), le design (cartes « Améliorer », panorama qui montre les
maisons transformées), le testeur (partie complète par le joueur robot, partie jouée sur téléphone).

**Risques :**
- L'équilibrage bouge : plus de huttes bon marché à l'Antiquité, donc la croissance dépend des améliorations. On
  règle avec le joueur robot en visant la même durée qu'aujourd'hui.
- Le bonus « Vêtements de peau » (+1 place par hutte) disparaîtrait avec les huttes : il sera reporté sur tout le
  logement.
- Les parties en cours sont gardées : les bâtiments déjà construits restent, et peuvent être améliorés.

---

### 3. Des événements avec bonus et malus clairement affichés

**Ce qui existe déjà :** 6 événements, tous avec un choix, et des effets gagnants (gain immédiat ou production
accélérée quelques minutes). Pas de vrai malus.

**Précision importante :** le jeu tourne en temps réel, il n'a pas de tours. Les durées s'affichent donc en minutes
(« −20 % de nourriture pendant 3 min »), et les gains réguliers par seconde (« +1 bois par seconde pendant 4 min »).

**Quoi :**
- Des **bonus et des malus durables**, positifs ou négatifs, sur une ressource ou toute la production.
- **Chaque effet est écrit précisément**, généré à partir des données du jeu (donc toujours juste) :
  « −20 % 🍖 pendant 3 min », « +1 🪵/s pendant 4 min », « −2 habitants ».
- Une **bande « Effets en cours »** sous les ressources : vert pour un bonus, rouge pour un malus, avec le temps
  restant. Les taux par seconde affichés tiennent compte de l'effet.
- **Deux sortes d'événements** : ceux qui arrivent sans choix (bonne récolte, épidémie), et ceux qui proposent
  un choix, avec les conséquences de chaque option affichées sur le bouton avant de cliquer.
- **8 nouveaux événements** (2 ou 3 par époque), par exemple :
  - Préhistoire : *Hiver rigoureux* (choix : brûler 40 🪵 pour se chauffer, ou −30 % 🍖 pendant 3 min) ;
    *Bonne cueillette* (+50 % 🍖 pendant 3 min).
  - Antiquité : *Épidémie* (choix : isoler les malades, −25 % de production pendant 3 min, ou ne rien faire,
    −3 habitants) ; *Fête des moissons* (choix : −60 🍖 pour +20 % de production pendant 4 min, ou rien).
  - Moyen Âge : *Famine* (−20 % 🍖 pendant 3 min, réduit si on a des greniers pleins) ; *Découverte d'une
    carrière* (+1 🪨/s pendant 5 min) ; *Brigands sur la route* (une caravane perdue, ou payer 30 🪙 d'escorte).
- Un événement toutes les 3 à 5 minutes au lieu de 4 à 7, pour en voir 8 à 10 par partie.

**Comment :** le concepteur (liste et dosage, jamais de malus qui ruine une partie), la logique, le design (bande des
effets), le testeur. Le son ajoute un petit son différent pour un malus.

**Risques :** un malus mal dosé peut frustrer. Règle : un malus ne fait jamais tomber sous zéro et ne tue pas plus de
3 habitants ; les malus sont plus rares que les bonus.

---

### 2. Une dimension culturelle et historique

**Quoi :**
- Une carte **« 📖 Le saviez-vous ? »** courte (2 à 4 lignes) qui apparaît en bas de l'écran **sans arrêter le
  jeu** et se ferme d'un toucher ou toute seule après quelques secondes.
- Quand : au **Grand Bond** (une fiche un peu plus longue sur l'époque : modes de vie, inventions), au **premier
  exemplaire d'un bâtiment**, à chaque **invention** et à certains **événements**.
- Un onglet **« Encyclopédie »** dans le Journal rassemble toutes les fiches débloquées, pour les relire. Le joueur
  voit qu'il en reste à découvrir (« 23 / 55 »).
- Une option pour couper les cartes (elles restent dans l'Encyclopédie).
- Exemple de ton : « **Les briques cuites.** Il y a plus de 5 000 ans, en Mésopotamie, on a commencé à cuire
  l'argile au four : la brique devient dure comme la pierre et ne fond plus sous la pluie. Des villes entières en
  sont bâties. »

**Comment :** environ 55 fiches pour les 3 époques (3 époques, une quinzaine de bâtiments, 29 inventions, les
événements). Le concepteur les écrit ; chaque date et chaque chiffre est vérifié sur Wikipédia ; le design s'occupe
de la carte. Les fiches sont dans un fichier séparé, faciles à corriger.

**Risques :** une erreur historique serait gênante : tout est vérifié, et sans certitude on reste prudent
(« environ », « dans certaines régions »). Le jeu simplifie l'histoire (une seule civilisation qui traverse toutes
les époques) : les fiches le disent en ouverture.

---

### 4. De nouvelles époques

Les 5 époques déjà prévues dans la proposition de départ, dans l'ordre. Chacune garde le principe du jeu : **une
mécanique à elle**, pas seulement de plus gros chiffres (le feu à la Préhistoire, les grands chantiers à
l'Antiquité, les caravanes au Moyen Âge). Les chaînes de bâtiments du point 1 continuent.

| Époque | Nouvelles ressources | Mécanique propre | Bâtiments (nouveaux ou améliorés) | Métiers |
| --- | --- | --- | --- | --- |
| **Renaissance** | 📕 Livres | **Expéditions maritimes** : les caravanes deviennent des navires. Voyages plus longs, risque de naufrage, mais chaque expédition réussie rapporte une **découverte permanente** (pomme de terre et maïs : +nourriture ; cartes du monde : +savoir ; cacao et épices : +or). | Maison de ville (+10), Imprimerie (← Scriptorium), Port (← Relais), Docks (← Halle), Ferme nouvelle (← Moulin) | Imprimeur, Navigateur |
| **Révolution industrielle** | ⚫ Charbon, 🔩 Acier | **La vapeur** : des machines à vapeur doublent un métier au choix, mais brûlent du charbon en continu. Plus de charbon : les machines s'arrêtent (rappel du feu de la Préhistoire). Le train fait partir les cargaisons tout seul. | Immeuble ouvrier (+16), Usine, Aciérie, Gare (← Port), Gare de marchandises (← Docks), Ferme mécanisée, École (← Imprimerie) | Mineur de charbon, Ouvrier, Ingénieur |
| **Ère électrique** | ⚡ Électricité (pas un stock : une production face à une consommation) | **Le réseau** : chaque bâtiment moderne consomme de l'électricité, les centrales en produisent. En déficit, tout tourne au ralenti ; il faut équilibrer. | Centrale à charbon, puis Barrage (← Centrale), Immeuble électrifié (+24), Laboratoire (← École), Ferme électrifiée | Électricien, Chercheur |
| **Ère numérique** | 💾 Données | **L'automatisation** : des robots occupent des postes sans habitant (ils consomment de l'électricité), et la **répartition automatique** des habitants se débloque. | Tour d'habitation (+40), Centre de données (← Laboratoire), Usine robotisée (← Usine), Serre automatisée | Programmeur |
| **Ère spatiale** | 🛰️ Alliages, ⛽ Ergols | **La fusée** : un grand chantier en 5 étages, puis des essais de lancement dont la réussite dépend du savoir accumulé. Le lancement termine la partie. | Base de lancement, Centre de contrôle (← Centre de données), Serre hydroponique | Astronaute, Ingénieur spatial |
| **Nouvelle ère** | ✨ Reliques | **Le prestige** : on recommence au feu de camp avec des Reliques, des bonus permanents, et des variantes (« un monde sans fer »). | – | – |

Chaque époque apporte aussi : 8 à 10 inventions, 6 à 8 jalons, un grand chantier, 2 ou 3 événements, ses fiches
culturelles, son panorama en pixel art et ses sons.

**Durée visée :** environ 15 minutes par époque pour un testeur, pour une partie complète de 2 h à 2 h 30.
À ajuster avec vous.

**Livraison :** comme prévu au départ, en 2 fois, chacune jouable :
- **Palier 2** : Renaissance et Révolution industrielle (environ 4 sessions).
- **Palier 3** : Ère électrique, Ère numérique, Ère spatiale, fusée et Reliques (environ 6 sessions).

**Comment :** toute l'équipe : concepteur (mécaniques, équilibrage), logique, design (panorama de chaque époque),
son, testeur.

**Risques :**
- C'est beaucoup de contenu : d'où les 2 livraisons.
- L'électricité et les robots ajoutent de la gestion : il faut qu'elle reste lisible sur un petit écran. Chaque
  mécanique sera d'abord essayée seule.
- Le prestige change la façon de jouer : il sera détaillé dans une proposition à part avant le palier 3.

---

### Ce qu'il faut décider

1. **Point 5** : ok pour lancer ?
2. **Point 1** : l'arbre vous convient-il ? Ancien bâtiment retiré dès que son successeur est débloqué
   (recommandé), ou à la lettre au Grand Bond ? « Maison en briques » ou « maison en torchis » ?
3. **Point 3** : ok pour les événements et les durées en minutes ?
4. **Point 2** : ok pour les cartes « Le saviez-vous ? » et l'Encyclopédie ?
5. **Point 4** : la liste des époques et leurs mécaniques vous conviennent-elles ? Environ 15 minutes par époque ?

Pour répondre : changer la ligne `Statut` (par exemple « validé : 5, 1 (recommandé), 3 »), ou répondre dans la
conversation.
