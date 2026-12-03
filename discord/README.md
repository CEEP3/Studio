# Discord

- `structure.json` : la trame actuelle du serveur (catégories et salons), relue avec l'action GitHub
  **Salons Discord → Run workflow → inspecter**. Le rôle communication la lit avant de créer quoi que ce soit.
- `jeux/<jeu>.json` : un fichier par nouveau jeu mis en test. Dès qu'il est poussé sur `main`, l'action crée sa
  catégorie ou ses salons en copiant ceux du jeu modèle (mêmes salons, mêmes types, mêmes permissions, mêmes
  étiquettes de forum, avec le nom du jeu remplacé).

Exemple de `jeux/carte-mystere.json` :

```json
{ "jeu": "Carte Mystère", "modele": "Ricochet", "dans_categorie": "À tester" }
```

- `jeu` : le nom du nouveau jeu.
- `modele` : un jeu déjà en test dont on copie la trame.
- `dans_categorie` (facultatif) : à mettre quand chaque jeu est un ou plusieurs salons dans une catégorie commune
  (comme « À tester »). Sans ce champ, si le modèle a sa propre catégorie, une nouvelle catégorie est créée.
- `nom_categorie` (facultatif) : pour forcer le nom de la nouvelle catégorie.

Un fichier déjà traité ne se modifie pas. Ce qui existe déjà n'est jamais recréé.
