# Coach volley

**Type :** application (pas un jeu)   **Dépôt :** [CEEP3/coach-volley](https://github.com/CEEP3/coach-volley)
**Ouvrir :** <https://serveur.tail43c9a7.ts.net/coach-volley/>

## Vision

L'assistant de l'entraîneur de volley en système 4-2 : préparer et mener une séance depuis une tablette, au bord
du terrain, même sans internet.

## Ce qui existe

38 exercices filtrables par poste et par thème, génération de séances de 60, 90 ou 120 minutes avec minutage,
ardoise tactique où l'équipe se replace en temps réel selon le ballon, gestion des joueurs et des équipes.
Détail dans le README du dépôt.

## Technique

- Fichiers statiques (`index.html`, service worker `sw.js`, manifeste) : application installable et hors ligne.
- Données sur l'appareil (stockage du navigateur), avec sauvegarde et import.
- Servie par le serveur CEEP3 (Docker + Caddy), mise à jour à chaque modification de `main`.

## Contraintes

- Après chaque modification, changer `VERSION` dans `sw.js`, sinon les tablettes gardent l'ancienne version.
- Rester utilisable hors ligne et sur tablette en extérieur (gros boutons, bon contraste).

## Consignes pour l'équipe

- **Concepteur :** penser comme un entraîneur pressé : trouver un exercice ou lancer une séance en quelques
  touchers. Les exercices doivent être justes sur le plan du volley.
- **Design :** tablette d'abord, en portrait et en paysage, lisible en plein jour.
- **Logique :** ne jamais perdre les données de l'utilisateur ; le placement automatique de l'ardoise doit
  rester cohérent avec le système 4-2.
- **Son :** sans objet, sauf un éventuel signal de fin d'exercice, discret et désactivable.
- **Testeur :** tester hors ligne et la mise à jour du service worker.

## Historique

- 2026-12 : ajoutée au studio.
