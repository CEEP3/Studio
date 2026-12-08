Statut : réalisée le 8 décembre 2026 (PR ricochet n°4 et n°5) ; validée le 8 décembre 2026 par le patron humain (barème tel quel : victoire ≥ +2, 1 clic d'effort par 10 s, réduction d'abandon ≤ 10)

## Ricochet : cote plus juste, défi du jour sans triche, retour au menu

**Jeu :** Ricochet   **Proposé par :** patron humain (depuis le panneau du serveur), rédigé par le patron IA
**Idée d'origine :** #8 https://github.com/CEEP3/Studio/issues/8

**Pourquoi :** les joueurs doivent avoir envie de rejouer, avec un classement en qui ils ont confiance. Aujourd'hui,
on peut copier la solution du défi du jour avant de le jouer, et un joueur qui s'accroche est puni : sur les 22
victoires enregistrées sur le serveur, **8 ont fait baisser la cote**, parfois plus qu'un abandon. Exemple réel :
une manche « Normal » gagnée après 11 clics et 7 minutes a coûté **−32**, alors qu'abandonner aurait coûté −20.

**Quoi :** quatre changements, livrés dans l'ordre demandé (1 et 4, puis 3, puis 2).

### 1. Les défis entre amis ne comptent pas pour la cote (mode « amical »)

Ce que j'ai trouvé en lisant le code :
- **Avec un compte, c'est déjà le cas côté serveur** : les parties « Défier un ami » (et « Parcours perso »,
  « Choisir le parcours » en multijoueur) ne changent pas la cote du classement mondial. Rien à corriger là.
- **Sans compte, la cote de l'appareil bouge, elle** : le jeu la calcule lui-même sans tenir compte du mode. On peut
  rejouer le même défi en boucle (bouton « Rejouer ») et monter dans le classement « Sur cet appareil ». C'est
  sans doute ce qui a été vu.
- **Rien n'indique au joueur si une partie compte ou non.**

Changements :
- sans compte aussi, les défis et parcours choisis à la main ne changent plus la cote ;
- une étiquette **« Partie amicale : ne compte pas pour la cote »** au début de la partie et sur l'écran de fin ;
  à l'inverse, « Partie classée » sur les modes qui comptent.

L'option « seule la première tentative compte » n'est pas utile : avec le mode amical, aucune tentative ne compte.

### 4. Les trajets du défi du jour restent cachés tant qu'on ne l'a pas joué

- Le serveur ne renvoie les trajets des autres **qu'à un joueur connecté qui a déjà fait le défi du jour**
  (réussi ou abandonné). Aux autres, il renvoie seulement les pseudos, les clics, les temps et les scores : impossible
  de récupérer les solutions en inspectant les requêtes.
- Dans le classement, à la place des trajets : « Termine le défi du jour pour voir les solutions ».
- Sans compte, on ne voit jamais les trajets des autres (le serveur ne peut pas savoir si on a joué).

### 3. Perdre coûte moins cher quand on s'est accroché (barème à valider)

Barème actuel : une victoire rapporte `(score − 3500) ÷ 60` (de **+25** au mieux à **−42** au pire), un abandon
coûte toujours **−20**.

Barème proposé :
- **Victoire** : même calcul, mais **jamais moins de +2**. Une victoire ne peut plus faire perdre de points ;
  une victoire laborieuse rapporte peu.
- **Abandon** : **−20, réduit de 1 point par « effort »**, avec **au plus 10 points de réduction** (un abandon
  coûte donc entre −20 et −10, toujours quelque chose).
  - Effort = le nombre de clics, mais au plus un clic toutes les 10 secondes : `effort = min(clics, secondes ÷ 10)`.
  - Laisser la partie ouverte sans jouer ne rapporte rien (0 clic = 0 effort), et cliquer au hasard très vite
    non plus (10 clics en 20 secondes = 2 d'effort).

| Situation (exemples tirés des vraies manches) | Aujourd'hui | Proposé |
|---|---|---|
| Victoire parfaite, 5 000 points | +25 | +25 |
| Victoire en 5 clics, 1 min 45 (4 290 points) | +13 | +13 |
| Victoire en 5 clics, 4 min 15 (3 038 points) | −8 | **+2** |
| Victoire en 11 clics, 7 min 17 (1 600 points) | −32 | **+2** |
| Abandon tout de suite (0 clic) | −20 | −20 |
| Abandon après 4 clics et 3 min | −20 | **−16** |
| Abandon après 12 clics et 7 min | −20 | **−10** |

Effet d'ensemble, rejoué sur les 26 manches du serveur : la cote monte un peu plus vite en moyenne (une victoire
rapporte en moyenne +9 au lieu de +3). Si tu trouves que c'est trop, deux réglages simples : un plancher de
victoire à 0 au lieu de +2, ou une réduction d'abandon plafonnée à 5 au lieu de 10. **Ces trois chiffres (+2,
10 secondes par clic, plafond de 10) sont à ajuster avant la réalisation.**

Les cotes déjà gagnées ou perdues ne sont pas recalculées : le nouveau barème s'applique aux parties suivantes.

### 2. Bouton « Menu principal » en fin de partie

- Sur l'écran de résultat de la manche (à côté de « Voir le résultat ») et sur l'écran de fin de partie : un bouton
  **« Menu principal »**.
- « Rejouer » existe déjà sur l'écran de fin ; il reste à côté, en bouton principal, pour enchaîner.

**Comment :**
- Serveur (code de Ricochet dans PocketBase) : le barème dans `ricochet_logique.js` (calcul de la cote), le tri
  des trajets dans `daily_board` (`ricochet_serveur.js`). Les essais automatiques de l'API (`essai-api.mjs`)
  sont complétés : trajets cachés ou non, barème sur les exemples du tableau.
- Jeu (`ricochet.js`) : même barème pour la cote de l'appareil, mode amical sans compte, étiquettes
  « classée / amicale », message à la place des trajets, bouton « Menu principal ».
- Deux pull requests dans `CEEP3/ricochet` : la première pour les points 1 et 4 (les plus urgents), la seconde pour
  les points 3 et 2 une fois le barème validé. Chacune avec sa préversion privée pour essayer avant de fusionner.
- Rôles : logique (barème, serveur), design (étiquettes, boutons).

**Effort :** petit : une session pour les deux pull requests.
**Coût :** 0 €.
**Risques :**
- Le nouveau barème fait un peu monter les cotes avec le temps (voir plus haut) : à surveiller dans le classement,
  facile à réajuster ensuite.
- Le classement « Sur cet appareil » des joueurs sans compte garde les points déjà gagnés avec des défis.
- Un joueur connecté qui a fait le défi du jour peut toujours donner la solution à un ami en dehors du jeu :
  le masquage empêche la triche dans le jeu, pas entre amis.
