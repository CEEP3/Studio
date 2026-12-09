Statut : en attente

# Rift Vault : jouer ses decks (table de jeu virtuelle) ? Étude légale, faisabilité et découpage

**Application :** Rift Vault   **Proposé par :** patron humain, étude rédigée par le patron IA et le concepteur

**La demande :** jouer dans Rift Vault avec les decks du deck builder, contre des amis ou des bots, sur une table
virtuelle, avec un tutoriel, des défis, et l'import/export des decks.

**En bref :** les règles de Riot **interdisent l'essentiel** de cette demande pour une appli de fan : la table de
jeu propre à Riftbound, le moteur de règles, les bots et donc les défis. Ce qu'on peut faire sans risque :
**l'import/export des decks** (dont le code de deck commun à la communauté), **jouer avec un ami sur une table
multi-jeux existante** (Tabletop Simulator) grâce à un export, et **un guide des règles** (lecture, pas de partie
jouée). Le studio recommande de ne faire que ça, et de demander une clé d'API à Riot pour être en règle.

---

## 0. Vérification légale (faite le 9/12/2026)

Source principale : la **« Digital Tools Policy » de Riftbound** sur le portail développeur de Riot
(<https://developer.riotgames.com/docs/riftbound>), complétée par le « Legal Jibber Jabber » qu'elle cite. Elle ne
porte pas de date de révision : à relire avant chaque étape.

| Point de la demande | Ce que dit Riot | Verdict |
| --- | --- | --- |
| Table de jeu propre à Riftbound (table libre, sans règles) | « No standalone clients solely for Riftbound. » Le jeu manuel n'est accepté qu'au cas par cas, **dans des plateformes valables pour plusieurs jeux**. | ❌ Interdit dans Rift Vault |
| Moteur de règles, bots | « No automated rule enforcement (where the software controls or enforces the rules). » | ❌ Interdit |
| Défis (« gagne en un tour », contre un bot) | Ils ont besoin du moteur de règles. | ❌ Interdit |
| Multijoueur | Une appli de jeu doit passer par la connexion Riot (RSO). Pas de matchmaking par niveau, de classement ni de tournoi dans l'appli. | ❌ Hors de portée |
| Tutoriel interactif avec parties guidées | C'est une partie jouée avec des règles appliquées par le logiciel. | ❌ Interdit. ✅ Un **guide illustré des règles**, à lire, est permis. |
| Deck builder, import/export de decks | Les deck builders et bibliothèques de cartes sont cités comme exemples d'outils acceptés. | ✅ Permis |
| Images des cartes | « Your App may only use Riftbound assets (including cards) provided by the Riot API. » Il faut une **clé d'API propre à l'appli**, accordée par Riot sur demande. | ⚠️ À régulariser (voir ci-dessous) |
| Argent | Pas de publicité ni de vente. Les dons facultatifs sont permis. | ✅ Rien à changer : Rift Vault est gratuit |
| Mentions | Ne pas laisser croire que Riot soutient l'appli, et afficher la mention de la section 6 du Legal Jibber Jabber. | ⚠️ À vérifier dans l'appli |

**Un point qui existe déjà, indépendant de cette demande :** Rift Vault affiche les images du CDN de Riot et lit
les cartes par Riftcodex (API de fan), **sans clé d'API Riot**. D'après cette politique, même un deck builder doit
avoir sa clé. Ce n'est pas urgent, mais pour être en règle, le patron humain peut **demander une clé de
développement pour Rift Vault** sur le portail développeur de Riot (gratuit, avec son compte Riot). Le studio
prépare le texte de la demande. Riot peut l'accorder, la refuser ou la retirer.

**Ce qui demanderait un accord de Riot :** tout le reste (table, moteur, bots, défis, multijoueur). Riot dit ne
pas l'accorder pour l'instant. Inutile de développer avant un changement de politique ou un client officiel :
Riot a dit en 2026 « y réfléchir », sans annonce.

---

## 1. Ce que le studio recommande de faire

### Étape A : export et import des decks (l'ordre souhaité commence ici)

**Aujourd'hui :** « Copier la liste » (texte) et « Importer » une liste texte existent déjà.

**Quoi :**

- **Code de deck** : export et import du format de **Piltover Archive** (bibliothèque libre, licence
  Apache-2.0, `@piltoverarchive/riftbound-deck-codes`). C'est le code que partagent les sites de la
  communauté. Il comprend le deck principal, le sideboard et le champion choisi.
- Bouton **« Partager »** : le code de deck, ou un lien Rift Vault qui ouvre le deck chez un ami.
- Import plus souple : coller un code **ou** une liste texte au format des autres sites, avec un rapport clair
  des lignes non reconnues.
- **Liste pour tournoi** : export au format de la fiche de deck officielle (copier-coller).
- Les decks importés passent par la vérification existante (`src/lib/rules.ts`).

**Estimation :** 1 séance de travail. Risque faible.

### Étape B : jouer avec un ami sur Tabletop Simulator (à la place de la table libre)

**Quoi :** un bouton **« Exporter pour Tabletop Simulator »** qui fabrique le fichier de deck à importer dans
Tabletop Simulator (une table de jeu valable pour tous les jeux, celle que la politique de Riot décrit). Les deux
joueurs y jouent à la main, en ligne. Une courte page explique comment faire.

**Limites :** Tabletop Simulator est **payant** (environ 20 € sur Steam), pour chaque joueur. Le studio ne paie
rien, mais ce n'est pas gratuit pour le joueur : l'étape est à valider en connaissance de cause. Le fichier
référence les images des cartes par leur adresse, comme le font les autres outils de la communauté : à vérifier
une fois la clé d'API obtenue.

**Estimation :** 1 séance. Risque moyen (format du fichier à tester).

### Étape C : guide des règles (à la place du tutoriel)

**Quoi :** une page **« Apprendre à jouer »** dans Rift Vault : mise en place de la table, phases d'un tour,
runes, champs de bataille, conquête et points, mots-clés. Elle est illustrée par des schémas faits par le studio,
sans images de Riot hors des cartes, et renvoie vers les règles officielles (« Rules Hub » de Riot). Les mots-clés
des cartes du catalogue renvoient vers leur explication. Elle se lit hors ligne, et on peut la sauter.

**Estimation :** 1 à 2 séances. Risque faible (texte écrit par le studio, à relire avec les règles officielles).

### Ce que le studio déconseille

**Étapes D (moteur de règles et bots) et E (défis) :** interdites aujourd'hui. Les estimer n'aurait pas de sens :
ce serait des semaines de travail pour une appli que Riot peut faire fermer.

---

## 2. Faisabilité technique

- **Dans l'appli existante :** les étapes A, B et C vont dans Rift Vault (TypeScript + Vite, PWA). Pas de module
  séparé, pas de serveur en plus, zéro euro pour le studio.
- **Pas de multijoueur côté serveur :** le jeu à deux se fait sur Tabletop Simulator. PocketBase n'est pas
  nécessaire.
- **Données des joueurs :** rien ne change dans IndexedDB. Seuls des boutons d'export et d'import s'ajoutent.

## À décider par le patron humain

1. Valider ou refuser chaque étape séparément : **A**, **B** (Tabletop Simulator, payant pour le joueur),
   **C**.
2. Le studio prépare-t-il la **demande de clé d'API** à Riot pour Rift Vault (c'est toi qui l'envoies) ?
