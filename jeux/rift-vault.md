# Rift Vault

**Type :** application (pas un jeu)   **Dépôt :** [CEEP3/riftbound-vault](https://github.com/CEEP3/riftbound-vault)
**Ouvrir :** <https://serveur.tail43c9a7.ts.net/riftbound-vault/>

## Vision

L'outil de poche du joueur de Riftbound (jeu de cartes de Riot Games) : sa collection, sa valeur et ses decks,
au même endroit, sur téléphone, même hors ligne.

## Ce qui existe

Catalogue complet des cartes et variantes, collection (normales et foil, valeur, progression par set, sauvegarde
JSON, export CSV), scanner de cartes par la caméra (OCR dans le navigateur), prix mis à jour chaque nuit, deck
builder avec vérification des règles, calendrier des sets et cartes à venir. Détail dans le README du dépôt.

## Technique

- TypeScript + Vite, application installable (PWA). Données de l'utilisateur dans le navigateur (IndexedDB).
- Cartes : API ouverte Riftcodex. Prix : API CardTrader (secret `CARDTRADER_TOKEN` du dépôt), repli sur les
  fichiers publics Cardmarket. Images : CDN officiel de Riot.
- Servie par le serveur CEEP3 (Docker + Caddy) : reconstruite à chaque modification de `main`, et chaque nuit
  avec les nouvelles cartes et les prix du jour.

## Contraintes

- Application non officielle : ne jamais utiliser les logos ou marques de Riot Games comme si l'appli était
  officielle, et garder la mention « non officielle » visible.
- Les images de cartes restent celles du CDN de Riot : ne pas les copier dans le dépôt.
- Règles de construction de deck centralisées dans `src/lib/rules.ts`.

## Consignes pour l'équipe

- **Concepteur :** ici, on parle d'ergonomie de collectionneur et de joueur, pas de game design : rapidité pour
  ajouter une carte, clarté des prix, fiabilité des règles de deck.
- **Design :** usage surtout sur téléphone, souvent d'une main, parfois en boutique ou en tournoi.
- **Logique :** ne pas casser les données des utilisateurs (IndexedDB) : toute évolution de format doit migrer
  l'existant.
- **Son :** sans objet.
- **Testeur :** tester hors ligne, le scanner, et l'import/export.

## Historique

- 2026-12 : ajoutée au studio.
- 2026-12-08 : déménagement sur le serveur CEEP3 (https://serveur.tail43c9a7.ts.net/riftbound-vault/) ; l'ancien lien GitHub Pages redirige et emporte la collection, les decks et la liste de souhaits
  enregistrés dans le navigateur. Annonce Discord et message dans la publication du forum à-tester.
  Cartes et prix (dont prix par langue CardTrader) mis à jour chaque nuit par le serveur.
