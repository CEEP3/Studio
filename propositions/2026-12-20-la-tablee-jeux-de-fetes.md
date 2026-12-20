Statut : en attente

## La Tablée : mini-jeux de fêtes à jouer en famille sur téléphone
**Jeu :** nouveau jeu   **Proposé par :** patron humain (rédigé par le patron IA)
**Pourquoi :** pendant les soirées de fêtes (entre cousins à Noël, entre amis au Nouvel An, **tous adultes**), tout
le monde peut jouer ensemble sans console ni appli à installer : chacun prend son téléphone, scanne un QR code, et c'est parti. Au moins
**12 joueurs en même temps**, jusqu'à 16 pour avoir de la marge.

**Quoi :**
- **Un salon en 10 secondes.** Un joueur crée une partie : un code de 4 lettres et un QR code s'affichent. Les
  autres scannent, tapent leur prénom, choisissent un emoji. **Aucun compte**, rien à installer.
- **Écran commun facultatif.** Si un PC ou une télé est branché, il affiche les questions, les scores et le
  podium (mode « grand écran ») ; sinon, tout se passe sur les téléphones.
- **Des parties courtes** (5 à 10 min par jeu), textes gros et lisibles, règles expliquées en une phrase,
  pensées pour des adultes : humour, questions piquantes, et un **mode « soirée »** plus osé (sous-entendus,
  questions coquines, rien d'explicite) que l'hôte active ou non au moment de créer le salon. Un classement de la
  soirée cumule les points de tous les jeux.
- **La compétition avant tout.** Chaque jeu rapporte des points au **tournoi de la soirée** : classement
  en direct, podium animé entre deux jeux, titres rigolos (« Le Picasso du dimanche », « Le pouce le plus
  rapide »…) et revanche en un bouton. On peut aussi jouer **en équipes** (par exemple deux familles de cousins).
- **Lot 1, pour le réveillon du 24/12** (4 jeux, dont un dessin et une course) :
  1. **Le Dessin qui voyage** (dans l'esprit du « téléphone arabe dessiné ») : chacun écrit une phrase, le
     voisin la dessine, le suivant devine le dessin, et ainsi de suite. À la fin, on rejoue chaque chaîne sur
     le grand écran, puis on vote pour la plus drôle (points au tournoi).
  2. **Le Quiz éclair** : questions à choix, plus on répond vite, plus on marque. Thèmes : culture générale,
     cinéma et séries, musique, années 2000-2010, insolite (plusieurs centaines de questions en français).
  3. **Qui de nous ?** : « Qui de nous finira la soirée en premier sous la table ? » Chacun vote pour un membre de
     la tablée, on dévoile les résultats. Points pour ceux qui ont voté comme la majorité.
  4. **La Course du pouce** : chacun a son coureur sur la piste (affichée sur le grand écran ou sur chaque
     téléphone) ; on tapote le plus vite possible pour avancer, avec des pièges (zones où il faut alterner deux
     boutons, bonus à saisir). 30 secondes par course, en manches éliminatoires.
- **Lot 2, pour le Nouvel An (31/12)** :
  5. **Devine mon dessin** : un joueur dessine, les autres tapent leur réponse ; le plus rapide marque, le
     dessinateur aussi si on trouve.
  6. **Dessin express** : tout le monde dessine le même mot en 60 s, puis vote pour le meilleur (et le pire).
  7. **La Course secouée** : on secoue son téléphone pour faire avancer son coureur (avec l'accéléromètre ; repli
     sur le tapotage si le téléphone refuse).
  8. **La Course d'obstacles** : on incline le téléphone pour diriger sa bille sur un parcours, le premier
     arrivé gagne.
  9. **Le Plus Rapide** : épreuves de réflexe (toucher dès que l'écran devient vert, retenir une suite, compter
     des objets…), éliminations jusqu'au champion.
  10. **L'Intrus** : tout le monde reçoit le même mot secret… sauf un. Indices à voix haute, puis vote.
  11. **Le Juste Nombre** : « Combien de marches dans la tour Eiffel ? » Le plus proche gagne.
  12. **Le Mot mystère** : chacun invente une fausse définition d'un mot rare, on vote pour la vraie.
  13. **Mime en équipes** : le téléphone affiche un mot à mimer, l'équipe a 60 s pour en faire deviner un
      maximum.
- **Mécaniques inspirées de jeux connus, mais tout est à nous** : noms, règles détaillées, dessins et textes
  sont créés par le studio, sans rien reprendre (ni nom, ni visuel) des jeux existants.

**Comment :**
- Appli web (PWA) dans un nouveau dépôt, nom proposé : **`la-tablee`** → adresse
  `https://serveur.tail43c9a7.ts.net/la-tablee/`, port 3017 sur le serveur. Pas de cadre lourd : HTML, CSS et
  JavaScript, comme les autres jeux du studio.
- Temps réel : **PocketBase du serveur** (déjà en place), une collection `tablee_salons` et une
  `tablee_actions`, nettoyées automatiquement après 24 h. Pas de compte joueur : les invités ont un jeton de
  salon (limites anti-spam par adresse comme pour Ricochet). L'hôte (le téléphone qui a créé le salon) mène la
  partie ; le serveur vérifie les réponses et les points pour éviter la triche des cousins.
- Rôles : concepteur (règles et contenus : questions, mots, thèmes), design (gros boutons, ambiance de fête,
  lisible même en fin de soirée), logique (salons, temps réel, jeux), son (petits sons de bonne réponse et de podium,
  libres de droits ou fabriqués dans le navigateur), testeur (**partie simulée à 16 navigateurs en même temps**
  sur la préversion, et essai sur vrais téléphones Android et iPhone).
- Sonde Uptime Kuma « La Tablée » ajoutée après la mise en ligne.

**Effort :** gros, découpé : lot 1 (plateforme, tournoi + 4 jeux) en 2 à 3 sessions, pour une pull request à tester
le **22 ou 23/12** ; lot 2 avant le 30/12, par ordre de priorité (les jeux non finis passent après les fêtes).
**Coût :** 0 €. Attention au **quota Claude Pro** (partagé) : construire le lot 1 en 3 jours va en consommer
beaucoup ; les autres tâches du studio passent après.

**Risques :**
- **Extinction de nuit (aujourd'hui 0 h 30 → 12 h 30)** : le serveur s'éteindrait pendant un réveillon qui
  dure, et serait éteint pendant un déjeuner de Noël avant 12 h 30. À décider : couper l'extinction les nuits
  du 24 au 25/12 et du 31/12 au 1/1 (et pour les déjeuners), sinon les parties seraient coupées net.
- **Internet obligatoire** : chaque téléphone doit avoir le Wi-Fi ou la 4G (le jeu passe par le serveur de la
  maison, comme Ricochet en multijoueur). Le jeu sera aussi léger que possible.
- **Courses en direct** : le serveur reçoit la position de chaque coureur quelques fois par seconde ; un petit
  décalage (0,1 à 0,3 s) est possible, c'est le serveur qui décide de l'arrivée pour que ce soit juste.
- **Accéléromètre** : sur iPhone, il faut toucher « Autoriser » au début de la course ; certains vieux
  téléphones ne l'ont pas (repli sur le tapotage).
- **Charge** : 16 téléphones sur le vieux PC, c'est peu pour PocketBase, mais le testeur le vérifiera à 16
  joueurs simulés avant la fusion.
- **Délai serré** : si le lot 1 n'est pas prêt et testé le 23/12, on livre seulement les jeux qui marchent
  (le Dessin qui voyage et le Quiz en priorité).
- **Contenus** : questions écrites par le studio, à relire rapidement par le patron humain ; le mode « soirée »
  reste coupé par défaut. Les salons sont privés (code de 4 lettres), mais l'adresse du jeu est publique :
  l'écran d'accueil précise que le jeu est réservé aux adultes.
