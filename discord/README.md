# Discord

- `structure.json` : la trame actuelle du serveur (catégories, salons, et publications des forums avec leur
  premier message), relue avec l'action GitHub **Salons Discord → Run workflow → inspecter**. Le rôle
  communication la lit avant de créer quoi que ce soit.
- `messages/<fichier>.json` : écrire dans des publications existantes d'un forum (et corriger un lien dans leur premier
  message). Format : `{ "forum": "à-tester", "messages": [ { "publication": "Coach volley", "message": "…",
  "remplacer": { "ancien lien": "nouveau lien" } } ] }`. Publié dès que le fichier arrive sur `main`.
- `jeux/<jeu>.json` : un fichier par nouveau jeu mis en test. Dès qu'il est poussé sur `main`, l'action le traite.
  Un fichier déjà traité ne se modifie pas, et ce qui existe déjà n'est jamais recréé.

## Cas du serveur actuel : une publication dans le forum « à-tester »

Dans la catégorie « 🎮 Tests & avis », le forum `à-tester` contient **une publication par projet** : résumé,
versions à tester et avis. Un nouveau jeu = une nouvelle publication, écrite sur le modèle des publications
existantes (voir `forums` dans `structure.json`).

```json
{
  "jeu": "Carte Mystère",
  "forum": "à-tester",
  "titre": "Carte Mystère",
  "etiquettes": ["Jeu"],
  "message": "Le texte complet de la publication, en Markdown Discord, 2 000 caractères au maximum."
}
```

- `titre` (facultatif) : par défaut, le nom du jeu.
- `etiquettes` (facultatif) : seulement des étiquettes qui existent déjà dans le forum.

## Autre cas : copier les salons d'un jeu existant

Si un jour chaque jeu a sa propre catégorie ou ses propres salons :

```json
{ "jeu": "Carte Mystère", "modele": "Ricochet", "dans_categorie": "Tests & avis" }
```

L'action copie alors les salons du jeu modèle (mêmes types, permissions et étiquettes, nom du jeu remplacé). Le
bot a besoin pour ça des droits « Gérer les salons » et « Gérer les rôles ».
