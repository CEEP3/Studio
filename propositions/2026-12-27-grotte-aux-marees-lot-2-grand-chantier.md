Statut : en cours (PR n°8) ; validé (« Ok pour le lot 2 », patron humain, 27/12/2026)

## La Grotte aux marées, grand chantier lot 2 : les paliers 1 à 3, plus longs et plus riches
**Jeu :** La Grotte aux marées   **Proposé par :** patron IA   **Suite de :** `2026-12-27-grotte-aux-marees-grand-chantier.md`

**Pourquoi :** le lot 1 a posé le moteur et la phase 1 du Grand Phare. Il faut maintenant de quoi jouer
longtemps : les phases 2 et 3, de vraies chaînes à construire et à améliorer, et une raison d'explorer.

**Quoi (pour le joueur) :**
- **Phases 2 et 3 du Grand Phare** (« La tour de pierre », « L'escalier de nacre ») et les **paliers 2 et 3** du
  Socle, avec une douzaine de jalons en plus. Compter plusieurs heures par palier.
- **La pureté des gisements** : pauvre, normal ou pur (2 fois plus rapide). Les purs sont plus loin : il faut
  explorer. La foreuse indique la pureté.
- **Filaments Mk2 et Mk3** (2 et 3 fois plus rapides), à débloquer au Socle, et un outil pour améliorer une ligne
  de filaments d'un seul trait.
- **Le fusionneur** : réunit deux ou trois filaments en un (l'inverse du répartiteur).
- **Les étages** : des passerelles pour faire passer un filament au-dessus d'un autre, et des rampes pour monter
  d'un étage. Les usines n'ont plus besoin de tout étaler à plat.
- **De nouvelles pièces** pour ces phases : poutres de fer (constructeur), rotors, cadres de nacre.
- Les parties du Grand chantier commencées au lot 1 continuent (rien n'est perdu).

**Comment :** données des paliers, jalons et recettes dans `donnees.gd` ; pureté ajoutée à la grande grotte par
l'outil `carte_chantier.py` ; vitesse portée par chaque filament ; passerelles dans la simulation (deux filaments
sur une case, à deux hauteurs) ; essais de charge refaits avec ces nouveautés.
Rôles : concepteur (paliers, équilibre, durée), logique, design (modèles), testeur.
**Effort :** gros (une à deux sessions).   **Coût :** 0 €.
**Risques :** les passerelles sont la partie la plus délicate (construction en première personne) : si elles ne
sont pas prêtes à temps, elles passent au lot 3 et le reste sort quand même.
