# Survival Games : L'Arène

**Dépôt :** [CEEP3/survival-games](https://github.com/CEEP3/survival-games)   **Jouer :**
<https://serveur.tail43c9a7.ts.net/survival/>

## Vision

Un battle royale de survie en vue de dessus, en pixel art, jouable dans le navigateur en un clic. Douze Tributs,
une arène générée à chaque partie, la course aux armes de la Corne ou la fuite dans les biomes, et un seul
survivant. Tendu, lisible, et jouable aussi bien seul contre des bots qu'entre amis.

## Ce qui existe

- Solo contre 1 à 11 bots (4 niveaux), hors ligne possible, trois tailles d'arène.
- Partie rapide avec matchmaking (sur serveur de jeu) et salon privé à code.
- Salon privé sans serveur (option `?p2p`, ancienne version GitHub Pages) : le navigateur de l'hôte fait tourner la
  partie, mise en relation par le serveur CEEP3 (PocketBase), puis WebRTC entre navigateurs.
- 9 biomes, coffres, Organisateurs, jour et nuit, faim et soif, spectateurs et sponsors, progression et skins.

Le détail est dans le README et `DECISIONS.md` du dépôt.

## Technique

- TypeScript, Vite, PixiJS v8 ; serveur Node + ws (optionnel, non hébergé gratuitement).
- `shared/` : simulation déterministe commune au serveur et au mode Solo (Web Worker).
- Tout le pixel art est généré par le code et tous les sons sont synthétisés en Web Audio : aucun fichier image
  ou audio.
- Tests Vitest, typecheck, lint ; servi par le serveur CEEP3 avec son serveur de jeu (https://serveur.tail43c9a7.ts.net/survival/) ;
  GitHub Pages ne publie plus qu'une redirection qui emporte la progression.

## Contraintes

- Gratuit : le serveur de jeu tourne sur le serveur de la maison (serveur CEEP3), sans frais d'hébergement.
- Pas de serveur relais (TURN) gratuit : certains réseaux très verrouillés ne peuvent pas rejoindre une partie.
- La mise en relation (mode `?p2p`) utilise la collection `survival_salons` de PocketBase, sur le serveur CEEP3
  (dossier `serveur/` du dépôt).

## Consignes pour l'équipe

- **Concepteur :** garder des parties courtes et lisibles ; chaque ajout doit marcher aussi contre les bots.
- **Design :** rester dans le pixel art généré par le code (rendu ~480×270 agrandi, sans lissage) ; penser aux
  commandes tactiles.
- **Logique :** toute règle de jeu va dans `shared/` pour rester identique en Solo, en salon privé et sur
  serveur. Lancer `npm run typecheck`, `npm test` et la construction.
- **Son :** prolonger le synthétiseur Web Audio existant (`client/audio/`).
- **Testeur :** tester le Solo, le salon privé sans serveur entre deux onglets (`?p2p&signal=local`), et la taille
  téléphone en paysage.

## Pistes déjà évoquées

- Idée du patron humain : un bouton « Jouer » qui fait entrer directement dans une partie publique avec des
  joueurs du monde entier, façon agar.io. S'il n'y a personne, le navigateur crée la partie sans que le joueur le
  voie, avec des bots remplacés au fur et à mesure par les vrais joueurs ; si l'hôte part, un autre joueur
  reprend la main. Gratuit, sur la base du salon privé sans serveur. **Mise de côté pour l'instant, à proposer
  quand le patron humain le souhaitera.**

## Historique

- 2026-12 : fiche créée à l'ouverture du studio.
- 2026-12-08 : déménagement sur le serveur CEEP3 (https://serveur.tail43c9a7.ts.net/survival/) ; l'ancien lien GitHub Pages redirige et emporte la progression et les réglages
  enregistrés dans le navigateur. Version complète avec serveur de jeu. Annonce Discord et message dans la publication du forum à-tester.
- 2026-12-08 : mise en relation des salons privés sans serveur de jeu (`?p2p`) par PocketBase au lieu de Supabase
  (proposition `propositions/2026-12-08-survival-mise-en-relation.md`, PR n°4 et n°5).
