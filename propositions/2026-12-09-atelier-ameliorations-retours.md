Statut : réalisé (PR atelier-des-epoques n°7 à n°13, en ligne le 9/12/2026) ; validé (9/12/2026 : les 5 points, dans l'ordre 5, 1, 3, 2, 4 ; arbre des bâtiments et liste des époques acceptés)

# L'Atelier des époques : améliorations après les premiers retours

**Jeu :** L'Atelier des époques   **Proposé par :** patron humain (retours des premiers tests), rédigé par le patron IA
et le concepteur

**Pourquoi :** les premiers testeurs finissent les 3 époques en 42 minutes environ. Ils aiment l'ambiance et la
gestion, mais trouvent pénible de tout faire une unité à la fois. La liste des bâtiments s'allonge à chaque époque, et
le jeu manque de contexte historique, d'événements marquants et de suite.

**Priorités du patron humain :** 5, puis 1, puis 3, puis 2, puis 4. Chaque point peut être validé ou refusé à part.

**Un point de vocabulaire :** le jeu avance en temps réel (par seconde), pas en tours. Les effets sont donc exprimés
en minutes : « −20 % de nourriture pendant 3 minutes » plutôt que « pendant 3 tours ».

---

## 5. Ne plus cliquer une unité à la fois (priorité 1)

**Aujourd'hui :** les métiers ont « − », « + » et « +5 ». Les bâtiments se construisent un par un.

**Quoi :**

- Pour chaque métier, une rangée **−10 · −5 · −1 · nombre · +1 · +5 · +10**, puis un bouton **Max** (tous les
  habitants sans métier vont dans ce métier).
- Le nombre devient **modifiable directement** : un appui dessus ouvre un petit champ où l'on tape la valeur voulue.
- En haut de la liste des métiers, un bouton **« Répartir les libres »** : il distribue les habitants sans métier
  entre les métiers visibles, à parts égales, en commençant par la nourriture si elle baisse.
- Bonus pour les bâtiments : construire **×1 / ×5 / ×10 / Max** (autant que les ressources le permettent), avec le
  coût total affiché avant de valider.
- Sur téléphone en portrait, 7 boutons ne tiennent pas sur une ligne : la rangée passe sur deux lignes
  (−10 −5 −1 | +1 +5 +10), avec des boutons d'au moins 44 px.

**Comment :** le moteur sait déjà ajouter ou retirer plusieurs habitants d'un coup (`assigner` limite tout seul au
possible). Il s'agit surtout de l'interface (`ui.js`, `style.css`) et d'un `construireN` dans le moteur. Rôles :
design, logique, testeur.

**Estimation :** petit, **une session (environ 1 h de travail du studio)**.

---

## 1. Faire évoluer les bâtiments d'une époque à l'autre (priorité 2)

**Règles proposées :**

1. Au Grand Bond, les bâtiments des époques précédentes **ne se construisent plus**. Ils disparaissent de la liste de
   construction.
2. Ceux déjà construits **continuent de fonctionner** et peuvent être **améliorés** vers leur équivalent de la
   nouvelle époque : bouton « Améliorer » (×1 / ×5 / Max), un peu moins cher qu'un bâtiment neuf, payé en partie avec
   la ressource propre à l'époque (🔶 bronze pour l'Antiquité, ⚙️ fer pour le Moyen Âge, et ainsi de suite).
3. Les bâtiments d'anciennes époques sont regroupés dans une ligne repliable « À améliorer (12) », pour libérer
   l'écran.
4. Les jalons qui comptent des bâtiments (« 5 maisons en briques ») comptent aussi ceux obtenus par amélioration.

**Arbre d'évolution proposé (à valider avant tout travail) :**

| Famille | Préhistoire | Antiquité (🔶 bronze) | Moyen Âge (⚙️ fer) |
|---|---|---|---|
| Logement | 🛖 Hutte (+2) | 🏠 Maison en briques (+4) | 🏘️ Maison de pierre (+6) |
| Réserves | 🧺 Remise (bois, pierre) et 🏚️ Grenier (nourriture) | 🏛️ Entrepôt (tout) | 🏬 Halle (tout, plus fer et or) |
| Savoir | 🗿 Pierre gravée | 📚 Bibliothèque (+5 % savoir) | ✒️ **Scriptorium** (nouveau : +400 savoir conservé, +8 % savoir) |
| Nourriture | 🌱 Champ (fin de Préhistoire) | 💧 **Champ irrigué** (nouveau : 2 fois un champ) | 🌬️ Moulin |
| Commerce | — | — | 🐪 Relais de caravanes |

Remarques :

- La remise et le grenier s'améliorent **tous les deux** en entrepôt : deux bâtiments anciens en deviennent un seul,
  plus efficace, ce qui allège encore la liste.
- Chaque amélioration garde au moins l'effet de l'ancien bâtiment, pour que le joueur ne perde jamais rien.
- La suite de l'arbre, pour les nouvelles époques, se trouve au point 4.

**Comment :** une propriété `ameliore: 'hutte'` (ou une liste) et une `epoque` sur chaque bâtiment dans
`donnees.js` ; dans le moteur, une fonction `ameliorer(e, id, n)` ; dans l'interface, une liste filtrée par époque et
la ligne repliable. Les sauvegardes existantes restent valables : les bâtiments déjà construits sont conservés.
Rôles : concepteur, logique, design, testeur (rejouer le joueur robot pour vérifier les durées).

**Estimation :** moyen, **2 sessions** une fois l'arbre validé.

---

## 3. Des événements avec bonus et malus clairement affichés (priorité 3)

**Aujourd'hui :** 6 événements (2 par époque), tous avec un choix, mais l'effet n'apparaît **qu'après** avoir
choisi. Aucun malus subi.

**Quoi :**

- **L'effet de chaque choix est écrit sur le bouton, avant de choisir**, en couleurs : vert pour un bonus, rouge pour
  un malus. Exemple : « Sauver les récoltes : −40 🍖, −20 🪵 » ; « Laisser faire : +60 % 🍖 pendant 4 min ».
- **Deux sortes d'événements :**
  - **subis** (sans choix), annoncés avec leur effet et leur durée : famine (−20 % de nourriture pendant 3 min),
    bonne récolte (+30 % de nourriture pendant 3 min), épidémie (pas de naissance pendant 2 min), découverte (+X
    savoir), incendie (−25 % du bois en stock), fête (+15 % pour tout pendant 2 min) ;
  - **à choix**, comme aujourd'hui, avec les conséquences affichées.
- Les effets en cours restent visibles dans un **bandeau** sous les ressources, avec un compte à rebours (par
  exemple « 🌾 Bonne récolte : +30 % 🍖, encore 2:14 »).
- Les malus ont toujours une parade : un grenier plein amortit une famine, un gardien du feu réduit l'incendie, etc.
  Ils ne doivent jamais faire perdre une partie.
- **4 événements par époque au lieu de 2**, soit 12 pour les 3 époques actuelles.

**Comment :** de nouveaux types d'effet dans `donnees.js` (malus temporaire, perte de stock, pause des naissances) ;
le moteur gère plusieurs effets en même temps ; l'interface fabrique le texte de l'effet à partir des données, pour
qu'il soit toujours exact. Rôles : concepteur (textes), logique, design, son (un son pour les malus), testeur.

**Estimation :** moyen, **1 à 2 sessions**.

---

## 2. Une dimension culturelle et historique (priorité 4)

**Quoi :**

- Des **fiches courtes** (2 à 4 phrases, ton simple et pédagogique) qui apparaissent :
  - au **passage d'époque** : une fiche plus longue sur la période (dates, modes de vie, grandes inventions) ;
  - au **premier exemplaire d'un bâtiment** et à **chaque invention** : une anecdote vraie, par exemple « Les
    premières écritures, en Mésopotamie vers 3300 avant notre ère, servaient surtout à compter des sacs de grain et
    des moutons. » ;
  - après un **événement** : le fait historique qui l'a inspiré.
- **Sans casser le rythme** : la fiche s'affiche en petite carte en bas de l'écran, se ferme d'un appui et ne met
  jamais le jeu en pause. Un réglage permet de les couper.
- Toutes les fiches lues sont rangées dans un **« Carnet d'histoire »**, à relire, avec un compteur de fiches
  découvertes (une petite collection à compléter).

**Volume :** environ 45 fiches pour les 3 époques actuelles (3 fiches d'époque, 12 de bâtiments, 29 d'inventions,
plus celles des événements), puis une quinzaine par nouvelle époque.

**Exactitude :** chaque fait est vérifié sur Wikipédia avant d'être écrit, avec des dates arrondies et prudentes
(« vers », « environ »). Aucun texte n'est copié : tout est rédigé par le studio.

**Comment :** un fichier `jeu/histoire.js` séparé (textes uniquement) ; dans l'interface, une carte et un onglet
« Carnet ». Rôles : concepteur (rédaction), design, testeur.

**Estimation :** moyen, **1 à 2 sessions** (surtout de la rédaction).

---

## 4. De nouvelles époques (priorité 5)

La suite déjà prévue dans la proposition de référence (`2026-12-03-jeu-incremental.md`) : **5 époques**, chacune avec
**sa ressource** (qui sert aussi aux améliorations du point 1) et **sa mécanique propre**, pour que le jeu ne soit pas
seulement « plus de chiffres ». Objectif : environ 30 à 40 minutes par époque.

| Époque | Ressource propre | Mécanique propre | Nouveaux métiers | Bâtiments (amélioration ← ancien, ou nouveau) |
|---|---|---|---|---|
| **Renaissance** | 🎨 Œuvres d'art | **Mécénat** : dépenser de l'or pour commander une œuvre, qui donne un bonus pendant quelques minutes. **Expéditions maritimes** : les caravanes deviennent des navires, plus longs et plus risqués (choix d'itinéraire : sûr ou risqué). | Artiste, imprimeur, navigateur | Maison bourgeoise ← maison de pierre ; Comptoir ← halle ; **Imprimerie** ← scriptorium ; Domaine agricole ← moulin ; **Port** ← relais |
| **Révolution industrielle** | ⚫ Charbon | **Usines à vapeur** : une usine fait le travail de plusieurs ouvriers, mais brûle du charbon en continu. Si le charbon manque, elle s'arrête. **Fumées** : trop d'usines ralentissent les naissances, à compenser par des parcs. | Mineur de charbon, ouvrier, ingénieur | Immeuble ouvrier ← maison bourgeoise ; Docks ← comptoir ; École ← imprimerie ; Ferme mécanisée ← domaine ; **Gare** ← port ; **Usine** et **Parc** (nouveaux) |
| **Ère électrique** | ⚡ Électricité | **Réseau électrique** : les centrales produisent, les bâtiments consomment. Une jauge production/consommation : en déficit, tout ralentit (coupures). | Électricien, chercheur | Immeuble moderne ← immeuble ouvrier ; Entrepôt frigorifique ← docks ; Laboratoire ← école ; **Centrale** (charbon, puis barrage) |
| **Ère numérique** | 💾 Données | **Automatisation** : des programmes répartissent les habitants tout seuls selon une règle choisie (priorité nourriture, savoir, etc.) ; les gains hors ligne passent de 8 h à 12 h. | Programmeur, technicien | Tour d'habitation ← immeuble moderne ; Centre logistique ← entrepôt frigorifique ; Centre de données ← laboratoire ; Serre automatisée ← ferme |
| **Ère spatiale** | 🛰️ Alliages légers | **La fusée** : un dernier grand chantier en 5 étages (moteurs, réservoirs, navigation, capsule, lancement). Le lancement clôt la partie et ouvre une **nouvelle ère** : on recommence avec des **Reliques** (bonus permanents) et des variantes de partie. | Astronaute, ingénieur spatial | Habitat orbital ← tour ; Module de stockage ← centre logistique ; Observatoire spatial ← centre de données ; Serre hydroponique ← serre automatisée ; **Pas de tir** |

Chaque époque reçoit aussi ses inventions (environ 10), ses jalons (6 ou 7), un grand chantier (par exemple la
coupole de la cathédrale de Florence, l'Exposition universelle, la première centrale hydroélectrique, le premier
réseau mondial), ses 4 événements, ses fiches d'histoire et l'évolution du panorama.

**Découpage proposé :**

- **Palier 2** : Renaissance et Révolution industrielle, **4 à 5 sessions** ;
- **Palier 3** : Ère électrique, Ère numérique, Ère spatiale, fusée et Reliques, **6 à 8 sessions**.

À valider au moment de lancer chaque palier : le détail des inventions et des chiffres, réglés avec le joueur robot.

---

## Récapitulatif

| Ordre | Point | Effort | Estimation |
|---|---|---|---|
| 1 | 5. Moins de clics (−10 à +10, Max, saisie directe, répartir, construire ×N) | petit | 1 session |
| 2 | 1. Évolution des bâtiments (après validation de l'arbre) | moyen | 2 sessions |
| 3 | 3. Événements avec bonus et malus affichés | moyen | 1 à 2 sessions |
| 4 | 2. Fiches culturelles et Carnet d'histoire | moyen | 1 à 2 sessions |
| 5 | 4. Nouvelles époques | gros | palier 2 : 4 à 5 sessions ; palier 3 : 6 à 8 sessions |

Une **session** correspond à environ 1 h de travail du studio, plus ton test de la préversion avant la fusion. Chaque
point arrive dans sa propre pull request, dans l'ordre des priorités.

**Coût :** 0 €. **Quota :** le point 4 est le plus gourmand ; il peut s'étaler sur plusieurs jours.

**Risques :**

- Les sauvegardes des joueurs actuels doivent rester valables : chaque changement de données passe par une
  conversion testée (`npm test`).
- Les points 1 et 3 changent l'équilibre : on rejoue le joueur robot (`npm run sim`) après chacun pour garder des
  durées raisonnables.
- Sur petit écran, il faut vérifier chaque ajout d'interface en portrait (captures à 390 px).
- Faits historiques : un fait faux ou trop simplifié est possible ; la relecture sur Wikipédia limite ce risque.

## Décisions attendues du patron humain

1. Les 5 points, dans l'ordre 5, 1, 3, 2, 4 : **validés** ?
2. Point 5 : la rangée −10 … +10 avec saisie directe, Max et « Répartir les libres » (proposé), ou seulement une
   partie ?
3. Point 1 : l'**arbre d'évolution** du tableau ci-dessus vous convient-il (noms, regroupement remise et grenier en
   entrepôt, deux nouveaux bâtiments) ?
4. Point 4 : la liste des 5 époques, leurs ressources et leurs mécaniques vous conviennent-elles ?

## Avancement (9-10/12/2026)

- Point 5 (répartition rapide) : PR n°7, fusionnée.
- Point 1 (évolution des bâtiments) : PR n°8, fusionnée (et n°9 : correctif de cache).
- Point 3 (événements bonus/malus) : PR n°10, fusionnée.
- Point 2 (fiches d'histoire et carnet) : PR n°11, fusionnée.
- Point 4, Renaissance : PR n°12, fusionnée.
- Point 4, Révolution industrielle : PR n°13, fusionnée (fin du palier 2).
- Faits des fiches vérifiés sur internet (10 corrections, dont Mejyritch et Schöningen redatés en 2025).
- Point 4, palier 3 : Ère électrique, Ère numérique, Ère spatiale, fusée et Reliques : PR n°14, fusionnée.
- Variantes de partie, 3 faits corrigés, correctif d'un blocage (savoir) : PR n°15, fusionnée. Les 5 points sont faits ; annonce Discord publiée.
