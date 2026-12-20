Statut : en attente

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

**Livraison en deux lots :**
1. **Lot 1** : le chapitre 1 complet (8 niveaux, 6 robots, 5 Gloubs, vaisseau-mère), le choix des cartes, la
   sauvegarde, la publication « à-tester » sur le Discord.
2. **Lot 2** : les chapitres 2 et 3, le reste des robots et des Gloubs, le mode Survie.

**Effort :** gros, découpé en deux lots (le lot 1 en quelques sessions). Rôles : concepteur (niveaux, équilibre),
design (dessins des robots, des Gloubs et de la base), logique, son, testeur, communication.
**Risques :** l'équilibre des niveaux (trop facile ou trop dur) : la simulation sans écran sert à le régler ; la
place à l'écran sur un petit téléphone (9 cases × 5 couloirs + les cartes) : cases agrandies et cartes en bas.

**Coût :** zéro euro. **Ce qu'il faut au patron humain :** valider cette proposition et créer le dépôt GitHub
vide `CEEP3/rempart-lunaire` (nom proposé, modifiable).
