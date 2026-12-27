Statut : réalisé (paliers 1 à 3, les huit époques, en ligne depuis le 9/12/2026 : PR atelier-des-epoques n°1 et n°12 à n°15)

## L'Atelier des époques : un jeu incrémental du feu de camp jusqu'aux étoiles
**Jeu :** nouveau jeu   **Proposé par :** patron humain, rédigé par le patron IA et le concepteur
**Idée d'origine :** #1 https://github.com/CEEP3/Studio/issues/1

> Première version de cette proposition : « Terres inconnues » (piste A). Le patron humain a préféré la piste B,
> détaillée ci-dessous.

**Pourquoi :** un jeu incrémental solo se joue par petites touches, sur téléphone, quelques minutes plusieurs fois
par jour. Faire grandir une civilisation d'invention en invention donne un objectif clair à chaque instant (la
prochaine invention, la prochaine époque) et une progression qui se voit : le camp devient village, puis ville,
puis base de lancement.

**Quoi :**
- **Au début**, un feu de camp dans la nuit. On touche pour ramasser du bois, de la pierre et des baies. Les
  premiers membres de la tribu arrivent et on les affecte à des métiers (cueilleur, tailleur de pierre…) qui
  produisent tout seuls.
- **Les inventions** forment un arbre : chacune coûte des ressources et du savoir, et débloque quelque chose de
  concret (un métier, un bâtiment, une ressource, un multiplicateur). Le feu → la poterie → le four → le bronze…
- **Les jalons d'époque** sont les objectifs : chaque époque a 5 à 8 défis (« nourrir 20 habitants », « écrire le
  premier livre », « bâtir un pont »). Les réussir tous débloque le **Grand Bond** vers l'époque suivante, avec
  de nouvelles ressources et un nouveau décor.
- **Huit époques** : Préhistoire, Antiquité, Moyen Âge, Renaissance, Révolution industrielle, Ère électrique,
  Ère numérique, Ère spatiale. Chacune ajoute une mécanique à elle (par exemple les routes commerciales au
  Moyen Âge, l'énergie à gérer à l'Ère électrique), pour que le jeu ne soit pas seulement « plus de chiffres ».
- **Le panorama** en pixel art, en haut de l'écran, évolue avec la partie : huttes, temples, cathédrale,
  cheminées d'usine, gratte-ciel, puis la fusée sur son pas de tir. Avec un cycle jour et nuit.
- **Des événements** de temps en temps, avec un choix à faire (une comète apparaît, un voyageur propose un
  échange, une crue menace les champs).
- **La relance (prestige)** : une fois la fusée lancée, une nouvelle ère commence. On repart du feu de camp avec
  des **Reliques**, des bonus permanents, et des variantes de partie (« un monde sans fer », « une seule
  saison »).
- **Hors ligne** : en revenant, on récupère la production de son absence, plafonnée à 8 heures.

**Comment :**
- Jeu web statique (HTML, CSS, JavaScript, sans dépendance), publié sur GitHub Pages, installable en appli (PWA)
  et jouable hors ligne. Panorama et icônes en pixel art générés par le code.
- Toutes les données de jeu (ressources, inventions, jalons, époques) dans un fichier de données séparé, pour
  équilibrer sans toucher au moteur.
- Sauvegarde automatique dans le navigateur, plus un code d'export et d'import pour changer d'appareil. Pas de
  compte ni de Supabase dans la première version.
- Rôles : concepteur (arbre des inventions, jalons, courbes de coûts, prestige), logique (moteur, sauvegarde,
  gains hors ligne, outil de simulation pour l'équilibrage), design (panorama, interface au pouce), son (feu qui
  crépite, petit son à chaque invention, coupé par défaut), testeur (partie simulée sur plusieurs heures,
  sauvegarde, téléphone), communication (publication dans le forum « à-tester » quand c'est jouable).
- Dépôt : `atelier-des-epoques` (adresse `https://ceep3.github.io/atelier-des-epoques/`).

**Effort :** gros, découpé en paliers :
1. **Version jouable** : Préhistoire, Antiquité et Moyen Âge (environ 30 inventions et 20 jalons), le panorama de
   ces 3 époques, la sauvegarde et les gains hors ligne.
2. Renaissance et Révolution industrielle, puis les événements.
3. Les trois dernières époques, le lancement de la fusée et le prestige.

**Coût :** 0 €.

**Risques :**
- L'équilibrage est le vrai travail d'un jeu incrémental : trop lent, on s'ennuie ; trop rapide, on a tout vu en
  une soirée. L'outil de simulation et les retours Discord serviront à régler.
- Huit époques, c'est beaucoup de contenu : d'où la livraison par paliers, chacun jouable.
- La sauvegarde dans le navigateur peut être effacée (nettoyage, navigation privée) : d'où le code d'export.
- Inspiration assumée des grands jeux incrémentaux et de civilisation, mais concept, textes et graphismes
  originaux.
