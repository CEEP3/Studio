# Studio

**QG du studio : <https://serveur.tail43c9a7.ts.net/studio/>** : l'équipe au travail, les propositions, les jeux et la boîte à idées.

Le studio de jeux vidéo privé de CEEP3 : des petits jeux web à jouer entre amis, gratuits, dans le navigateur.

## Les jeux

Voir le [catalogue](catalogue.md).

## L'équipe

| Rôle | Ce qu'il fait |
| --- | --- |
| **Patron** (producteur) | Cherche des idées, rédige les propositions, répartit le travail, suit l'avancement. |
| **Concepteur** | Règles, équilibrage, progression : le fun du jeu. |
| **Design** | Menus, ergonomie téléphone et PC, graphismes et pixel art générés par le code. |
| **Logique** | Le code du jeu, les bots, le multijoueur, Supabase, la publication. |
| **Son** | Musique et bruitages originaux, synthétisés par le code. |
| **Testeur** | Vérifie que tout marche avant chaque mise en ligne. |
| **Communication** | Annonces sur le serveur Discord, appels aux testeurs, récap régulier, synthèse des avis. |

Chaque jeu a sa propre équipe : les mêmes rôles, guidés par la fiche du jeu dans [`jeux/`](jeux/).

## Comment s'en servir

Dans Claude (PC, tablette ou téléphone), avec ce dépôt et celui du jeu concerné :

- « Patron, propose-moi 3 idées de jeux. »
- « J'ai une idée pour Ricochet : … Rédige la proposition. »
- « Fais la revue de Survival Games. »
- « Réalise la proposition validée n° … »

Les propositions arrivent dans les **issues** de ce dépôt. Pour décider : ajoutez le label `validé` ou `refusé`,
ou répondez en commentaire. Les réalisations arrivent en **pull request** dans le dépôt du jeu : la fusionner met
le jeu à jour en ligne.

Les annonces Discord se publient toutes seules depuis le dossier [`annonces/`](annonces/), une fois le webhook
enregistré (voir `.github/workflows/discord.yml`).

Les règles complètes du studio sont dans [`CLAUDE.md`](CLAUDE.md).
