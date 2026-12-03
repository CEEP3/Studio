Statut : en cours (étape 1 et 2 livrées le 3 décembre 2026 ; reste le passage du patron)

## QG du studio : le site animé du studio

**Jeu :** aucun (outil du studio)   **Proposé par :** patron humain, rédigé par le patron IA

**Pourquoi :** suivre le studio sans passer par GitHub. En un coup d'œil, on voit qui travaille, ce qui attend une
décision et ce qui vient de sortir, et on peut proposer une idée depuis le même endroit, depuis le PC, la
tablette ou le téléphone.

**Quoi :** un site à l'adresse `https://ceep3.github.io/studio/` avec :

1. **Les bureaux, en pixel art animé.** Une vue en coupe du studio avec un bureau par rôle : patron, concepteur,
   design, logique, son, testeur, communication. Un personnage s'anime quand son rôle a travaillé récemment
   (il tape, dessine, compose, teste…) et somnole sinon. Une bulle au-dessus de lui résume sa dernière action.
   Un petit cycle jour et nuit suit l'heure de Paris.
2. **Le tableau des propositions** : en attente de votre avis, validées, en cours, terminées. Chaque carte
   s'ouvre sur GitHub pour la valider ou la refuser.
3. **La salle des jeux** : le catalogue, avec le lien pour jouer et les dernières nouveautés de chaque jeu.
4. **Le fil d'activité** : les derniers commits des jeux et du studio, les mises en ligne, les annonces Discord.
5. **La boîte à idées** : un formulaire (titre, jeu concerné ou nouveau jeu, description). Le bouton « Envoyer »
   ouvre GitHub avec l'idée déjà remplie (issue avec le label `idée`) ; il ne reste qu'à confirmer.
6. **Le passage du patron** : une tâche planifiée Claude, deux fois par jour, lit les nouvelles idées, les
   transforme en propositions au format du studio et répond sur l'idée d'origine.

**Comment :**
- Site statique (HTML, CSS, JavaScript, sans dépendance) dans un dossier `qg/` du dépôt `studio`, publié sur
  GitHub Pages par une action. Pixel art et animations générés par le code, comme dans Survival Games.
- Données lues depuis l'API publique de GitHub, sans clé (le dépôt `studio` et les jeux sont publics). Rafraîchi
  toutes les 60 à 90 secondes, avec un cache dans le navigateur pour rester sous la limite de l'API (60 requêtes
  par heure sans compte).
- Nouvelle règle du studio : chaque rôle commence ses messages de commit par son nom (`[design] …`,
  `[logique] …`). C'est ce qui permet au site de savoir quel personnage animer.
- Les propositions passent en issues GitHub (labels `proposition`, `validé`, `refusé`, `en cours`) ; les fichiers
  de `propositions/` restent lus en secours.
- Rôles : design (bureaux, personnages, mise en page), logique (données, publication), son (petits sons
  discrets, coupés par défaut), testeur (PC, tablette, téléphone), communication (annonce sur Discord).

**Effort :** moyen (2 ou 3 sessions) : 1) bureaux et fil d'activité ; 2) tableau, salle des jeux, boîte à idées ;
3) passage du patron et finitions.

**Coût :** 0 €. Le passage du patron utilise 2 des 5 tâches planifiées par jour de l'abonnement Pro.

**Risques :**
- « En direct » veut dire « mis à jour chaque minute environ », pas à la seconde.
- La boîte à idées demande d'être connecté à GitHub pour confirmer l'envoi. Elle ne peut pas lancer Claude
  directement : il faudrait une clé d'accès dans une page publique, que n'importe qui pourrait récupérer.
- Avec beaucoup de visiteurs en même temps, la limite de l'API GitHub peut ralentir les mises à jour (le cache
  limite ce risque).
