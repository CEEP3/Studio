Statut : réalisé (PR riftbound-vault n°5, en ligne le 9/12/2026) ; validé (9/12/2026)

# Rift Vault : codes de deck (export, import, partage)

**Application :** Rift Vault   **Proposé par :** patron humain, rédigé par le patron IA et le concepteur

**Pourquoi :** jouer ses decks ailleurs et récupérer ceux des autres. Aujourd'hui, Rift Vault ne sait copier et
importer qu'une liste texte.

**Quoi :**

- **Code de deck** au format de la communauté (Piltover Archive) : export et import, avec deck principal,
  sideboard et champion choisi.
- **Import souple :** coller un code ou une liste texte venue d'un autre site, avec un rapport clair des lignes
  non reconnues.
- **Liste pour tournoi**, au format de la fiche de deck officielle (copier-coller).
- **Bouton « Partager »** : le code de deck, ou un lien Rift Vault qui ouvre le deck chez un ami.
- Les decks importés passent par la vérification des règles existante (`src/lib/rules.ts`).

**Comment :**

- Bibliothèque libre `@piltoverarchive/riftbound-deck-codes` (licence Apache-2.0, sans dépendance).
- Rôles : logique et testeur.

**Effort :** petit (une séance).   **Coût :** 0 €.

**Risques :** une carte que Riftcodex nomme autrement que le code de deck. Elle est signalée dans le rapport
d'import, jamais ajoutée au hasard.

**Vérification légale (9/12/2026) :** la « Digital Tools Policy » de Riftbound
(<https://developer.riotgames.com/docs/riftbound>) cite les deck builders et l'import/export parmi les outils
acceptés. Elle demande aussi une clé d'API Riot pour les images des cartes : Rift Vault n'en a pas encore, à
régulariser à part (demande gratuite, faite par le patron humain).
