Statut : en cours (lots 1 à 3 en ligne le 20/12/2026, PR n°1 à n°4 ; reste le lot 4 : héroïque, Survie, classements) ; validé

## Rempart lunaire : défendre une base sur la Lune, couloir par couloir
**Jeu :** nouveau jeu   **Proposé par :** patron humain (rédigé par le patron IA)
**Pourquoi :** le patron humain veut un jeu « avec le même système que Plants vs Zombies » : un terrain en
couloirs, une ressource qu'on ramasse pour poser des défenses, des vagues d'ennemis qui avancent. On garde ce
**système** (un genre, la défense de couloirs), mais tout le reste est à nous : univers, personnages, noms,
dessins, sons et textes originaux. Rien n'est repris du jeu d'origine. Thème choisi par le patron humain : une
base lunaire. Joué en priorité sur **téléphone et PC** (écran en paysage, au doigt ou à la souris).

**L'histoire :** une petite base de recherche sur la Lune. Des envahisseurs gélatineux, les **Gloubs**, sortent
des cratères et marchent vers les dômes. L'équipe n'a que des robots bricolés et l'énergie du Soleil pour tenir.

**Quoi :**
- **Le terrain** : 5 couloirs de 9 cases. Les Gloubs arrivent par la droite. Si l'un d'eux atteint le bout d'un
  couloir, le **drone balai** de ce couloir part et nettoie tout (une seule fois par couloir) ; le suivant qui
  passe fait perdre le niveau.
- **La ressource, les cristaux d'énergie** : des cristaux tombent du ciel de temps en temps, et les **capteurs
  solaires** en produisent. On touche un cristal pour le ramasser.
- **Poser un robot** : on touche une carte en bas de l'écran, puis une case. Chaque carte coûte des cristaux et
  se recharge après usage. On peut **recycler** un robot (rend une partie du prix).
- **Les robots** (débloqués un par un, environ 12 au total), par exemple :
  - **Capteur solaire** : produit des cristaux ;
  - **Tourelle à plasma** : tire droit dans son couloir ; **Double tourelle** : deux tirs ;
  - **Cryo-canon** : tirs qui ralentissent ;
  - **Mur de régolithe** : bloque et encaisse longtemps ;
  - **Mine à gravité** : s'arme en quelques secondes, puis écrase le premier Gloub qui passe ;
  - **Lance-météores** : tir en cloche, passe par-dessus les boucliers ;
  - **Foreuse** : frappe au corps à corps, très fort, à courte portée ;
  - **Projecteur** : éclaire la face cachée (niveaux de nuit).
- **Les Gloubs** (environ 10), par exemple : le Gloub de base, le Gloub casqué (casque à faire tomber), le
  Sauteur (saute par-dessus le premier robot), le Gloub à trottinette (rapide), le Gloub bouclier (arrête les
  tirs droits), le Grand Gloub (énorme, écrase les robots), le Gloub volant, et un **vaisseau-mère** à la fin
  de chaque chapitre.
- **La progression** : 3 chapitres de 8 niveaux, chacun avec sa règle :
  - **Mer de la Tranquillité** : on apprend ;
  - **Face cachée** : la nuit, moins de cristaux, des projecteurs utiles ;
  - **Pôle Sud** : de la glace et des cratères qui bloquent certaines cases.
  
  Avant chaque niveau, on choisit 6 cartes parmi celles qu'on a débloquées et on voit les Gloubs annoncés. Une
  étoile par objectif (finir, ne perdre aucun drone balai, ne pas dépasser un budget). À la fin : mode
  **Survie** (vagues sans fin, record personnel).
- **Le confort** : pause, vitesse ×2, partie sauvegardée sur l'appareil, sons générés dans le navigateur.
  Interface entièrement en français.

**Un jeu long (demande du patron humain, 20/12) :** les jeux de ce genre tiennent des dizaines d'heures en
mélangeant plusieurs choses. On fait pareil :
- **5 chapitres de 10 niveaux (50 niveaux)** au lieu de 3 × 8, chacun avec sa règle, ses robots et ses Gloubs :
  Mer de la Tranquillité (apprendre), Face cachée (nuit), Pôle Sud (glace, cratères), Cratère Tycho (pluies de
  météores qui détruisent des cases), Orbite (on défend la station en apesanteur, le vaisseau-mère géant à la fin).
  Un **boss** à la fin de chaque chapitre, et des **niveaux spéciaux** au milieu (tapis roulant : les cartes
  arrivent toutes seules ; énigme : robots imposés, trouver comment tenir ; sans soleil ; contre la montre).
- **L'atelier** : chaque niveau rapporte des **pièces de lune**. On les dépense pour améliorer ses robots
  (3 crans chacun : plus de vie, tir plus rapide…), gagner des emplacements de cartes (6 → 8), de l'énergie de
  départ, un deuxième drone balai… On a toujours une raison de rejouer un niveau.
- **Les étoiles** : 3 objectifs par niveau (finir ; ne perdre aucun drone ; un défi propre au niveau, par exemple
  « sans mur » ou « moins de 1 000 cristaux »). Il faut des étoiles pour ouvrir les chapitres suivants et
  certains robots.
- **Le mode héroïque** : une fois l'histoire finie, les 50 niveaux se rejouent en version difficile (Gloubs
  plus nombreux et plus rapides, nouveaux mélanges) : le jeu double de taille.
- **La Survie** (vagues sans fin, record) et le **défi du jour** (le même niveau tiré au sort pour tout le monde
  ce jour-là, classement comme dans Ricochet), avec le compte joueur du studio.
- **Le carnet des Gloubs et les succès** : une fiche par Gloub rencontré, des badges à collectionner.

Durée visée : 4 à 5 heures pour l'histoire, autant pour l'héroïque, puis la Survie et le défi du jour sans fin.

**Comment (technique) :**
- Page web en HTML, CSS et JavaScript, dessin sur canevas 2D, sans moteur ni bibliothèque payante. Tous les
  dessins sont faits dans le code ou à la main par l'équipe, aucune image ni aucun son achetés.
- Écran en paysage ; sur un téléphone tenu en hauteur, un message invite à le tourner. Appli installable (PWA).
- Sauvegarde dans le navigateur. Plus tard, si le patron humain le valide : le compte joueur du studio
  (PocketBase) pour garder sa progression d'un appareil à l'autre et un classement du mode Survie.
- Servi par le serveur comme les autres jeux : `Dockerfile` et petit `Caddyfile` dans le dépôt, adresse
  `https://serveur.tail43c9a7.ts.net/rempart-lunaire/`. Le panneau, la surveillance et le déployeur le prennent
  en charge comme les autres.
- Tests : une simulation sans écran joue chaque niveau avec une défense type, pour vérifier qu'il est gagnable et
  pas trop facile ; un parcours navigateur (Playwright) vérifie qu'on peut jouer sans erreur.

**Livraison en lots :**
1. **Lot 1** : le chapitre 1 complet (10 niveaux, dont un spécial et le boss), 7 robots, 6 Gloubs, le choix des
   cartes, les étoiles, l'atelier (premiers achats), la sauvegarde ; publication « à-tester » sur le Discord.
2. **Lot 2** : chapitres 2 et 3.
3. **Lot 3** : chapitres 4 et 5, le vaisseau-mère final.
4. **Lot 4** : mode héroïque, Survie, défi du jour et classements (compte du studio), carnet et succès.

**Effort :** gros, découpé en quatre lots (le lot 1 en quelques sessions). Rôles : concepteur (niveaux, équilibre),
design (dessins des robots, des Gloubs et de la base), logique, son, testeur, communication.
**Risques :** l'équilibre des niveaux (trop facile ou trop dur) : la simulation sans écran sert à le régler ; la
place à l'écran sur un petit téléphone (9 cases × 5 couloirs + les cartes) : cases agrandies et cartes en bas.

**Coût :** zéro euro. **Ce qu'il faut au patron humain :** valider cette proposition et créer le dépôt GitHub
vide `CEEP3/rempart-lunaire` : validé et fait le 20/12/2026.
