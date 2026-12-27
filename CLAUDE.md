# Studio : règles de la maison

Ce dépôt est le siège d'un petit studio de jeux vidéo privé. Le **patron humain**, propriétaire du compte GitHub
`CEEP3`, décide. Claude fait tourner le studio : un producteur (le « patron IA ») et, pour chaque jeu, une
équipe de spécialistes (voir `.claude/agents/`).

Tout se fait en français : textes des jeux, propositions, messages de commit. Chaque rôle commence ses messages
de commit par son nom entre crochets (`[patron]`, `[concepteur]`, `[design]`, `[logique]`, `[son]`, `[testeur]`,
`[communication]`) : le QG du studio s'en sert pour savoir qui travaille.

## Règles qui ne se discutent pas

1. **Rien ne se construit sans validation.** Une idée, une amélioration ou un nouveau jeu commence par une
   proposition. Seules les propositions validées par le patron humain sont réalisées. Exception : corriger un
   bug évident qui casse un jeu en ligne. On le corrige, puis on le signale.
2. **Zéro euro en plus de l'abonnement Claude.** Hébergement sur le serveur de la maison (serveur CEEP3), comptes et données dans
   PocketBase sur ce même serveur (voir `docs/compte-joueur.md`), temps réel par un petit relais Node du jeu ou
   en WebRTC, ressources libres (OpenStreetMap, Wikimedia, Wikipédia…). Pas de serveur payant, pas
   d'API payante, pas d'images ni de sons achetés. Si une idée ne peut pas se faire gratuitement, la proposition
   le dit clairement, avec le coût.
3. **Jeux web d'abord, applis téléchargeables en bonus.** Chaque jeu se joue d'abord dans le navigateur, sur
   PC, tablette et téléphone, via un simple lien à partager. Quand c'est utile, on en fait aussi une version
   téléchargeable, toujours gratuitement :
   - **appli installable (PWA)** : le jeu web s'installe sur l'écran d'accueil (Android, iPhone, iPad) ou sur le
     PC, avec son icône et en plein écran, et peut marcher hors ligne. C'est la voie par défaut.
   - **appli Android (.apk)** avec Capacitor, et **appli PC (Windows, Mac, Linux)** avec Tauri, construites par
     GitHub Actions et proposées en téléchargement dans les Releases GitHub du jeu (ou sur itch.io).
   Les magasins officiels sont payants (Google Play : frais d'inscription uniques ; App Store : abonnement
   annuel) et ne se proposent qu'avec le coût indiqué.
4. **Le patron humain garde la main sur la mise en ligne.** Les réalisations arrivent dans le dépôt du jeu sous
   forme de pull request. Fusionner la pull request publie la mise à jour (le serveur CEEP3, ou GitHub Pages, se met à jour tout seul).
   On ne pousse jamais directement sur `main` d'un dépôt de jeu, sauf demande explicite.
5. **Pas de compte, pas de paiement à la place du patron humain.** Créer un dépôt ou un
   compte quelconque, c'est lui qui le fait. Le studio prépare tout et lui dit exactement quoi cliquer.
6. **Économiser le quota.** On ne fait intervenir que les rôles utiles à la tâche. Pas de musicien pour un bug de
   score.

## Organisation

| Fichier | Rôle |
| --- | --- |
| `catalogue.md` | La liste des jeux du studio : dépôt, lien pour jouer, technique, état. |
| `idees.md` | La réserve d'idées de nouveaux jeux, pas encore proposées ou en attente. |
| `jeux/<jeu>.md` | La fiche de chaque jeu : vision, public, technique, contraintes, consignes pour chaque rôle, historique. |
| `propositions/` | Les propositions écrites, quand les issues GitHub ne sont pas disponibles. |
| `discord/` | La trame du serveur Discord et les salons à créer pour chaque nouveau jeu en test. |
| `annonces/` | Les annonces Discord : chaque nouveau fichier poussé sur `main` est publié sur le serveur. |
| `.claude/agents/` | Les rôles : patron (producteur), concepteur, design, logique, son, testeur, communication. Chaque fiche finit par un **carnet d'astuces** que le rôle complète lui-même. |
| `docs/` | Les notices communes (compte joueur du studio…). |

Chaque jeu a **son équipe** : les mêmes rôles, spécialisés par la fiche du jeu. Avant toute tâche sur un jeu,
chaque rôle lit `jeux/<jeu>.md` et le README du dépôt du jeu (et `DECISIONS.md` s'il existe).

## Le circuit d'une proposition

1. **Origine** : une idée du patron humain, une trouvaille du patron IA, ou une proposition d'une équipe après la
   revue d'un jeu.
2. **Rédaction** : le patron IA (avec le concepteur du jeu concerné) écrit la proposition avec le modèle
   ci-dessous.
3. **Dépôt** : une issue dans **ce dépôt** (`CEEP3/studio`), avec le label `proposition` et un label de jeu
   (`jeu:ricochet`, `jeu:survival-games`… ou `nouveau-jeu`). Si aucun outil GitHub ne permet de créer une
   issue, écrire un fichier `propositions/AAAA-MM-JJ-titre-court.md` avec `Statut : en attente`, puis le
   committer et le pousser.
4. **Décision du patron humain** : il ajoute le label `validé` ou `refusé`, ou il répond en commentaire (« ok »,
   « non », « oui mais… »). Pour un fichier : il change la ligne `Statut`.
5. **Réalisation** : l'équipe du jeu travaille sur une branche du dépôt du jeu, le testeur vérifie, puis une
   pull request est ouverte et liée à la proposition (label `en cours` sur l'issue).
6. **Fin** : quand la pull request est fusionnée, on ferme l'issue, on met à jour l'historique dans
   `jeux/<jeu>.md` et, si besoin, `catalogue.md`. Si la nouveauté se voit pour les joueurs, la communication
   écrit une annonce dans `annonces/`.

Un nouveau jeu validé suit le même circuit, plus deux étapes : le patron IA crée sa fiche `jeux/<jeu>.md` et
l'ajoute au catalogue, et il demande au patron humain de créer le dépôt GitHub vide du jeu, en lui proposant un
nom court en minuscules avec des tirets (par exemple `carte-mystere`). Ce nom donne l'adresse du jeu :
`https://serveur.tail43c9a7.ts.net/<nom-du-dépôt>/`. La logique ajoute dans le dépôt un `Dockerfile`, un
`compose.yml` (port lié à 127.0.0.1, sur un port libre) et un `Caddyfile`, sur le modèle de `coach-volley`, et le
jeu n'utilise que des chemins relatifs. Après la fusion, Claude installe le jeu sur le serveur : clone dans
`~/apps/<nom-du-dépôt>`, puis route `/<nom-du-dépôt>/` dans le Caddy du serveur. Ensuite, chaque fusion sur
`main` le met à jour tout seul.

## Ce que chaque rôle doit savoir de la maison

- **Mise en ligne automatique.** Le serveur vérifie GitHub toutes les 5 minutes : quand `main` d'un dépôt change, il
  reconstruit le jeu (`docker compose up -d --build`). Chaque pull request web a aussi une **préversion privée**
  (`:8443/preview/<dépôt>/<numéro>/`, pour le patron humain) : la donner dans la pull request.
- **Code serveur d'un jeu** (comptes, scores, salons) : fichiers `serveur/pb_hooks/<jeu>*.js` et
  `serveur/pb_migrations/<n>_<jeu>_*.js` du dépôt du jeu. Le serveur les copie dans PocketBase après la fusion et
  revient à l'ancien code s'il ne redémarre pas. Notice : `docs/compte-joueur.md`.
- **Deux familles de jeux.** Web sans construction (HTML/JS servis par Caddy) ou avec construction (Vite, Node) ;
  et 3D avec **Godot 4.8** (Bloomfall, La Grotte aux marées : image `ceep3/godot:4.8`, mode d'emploi
  `~/outils/godot/LISEZMOI.md` sur le serveur).
- **Le PC chauffe.** Essais lourds (exports Godot, navigateurs) : un à la fois, avec `--cpus 4` pour Docker.
- **Le serveur s'éteint la nuit** (de 2 h 30 à 12 h 30, heure de Paris) : rien ne doit dépendre d'une tâche à ces
  heures-là.
- **Avant de pousser sur une pull request, vérifier qu'elle n'est pas déjà fusionnée.**

## Carnets d'astuces

Chaque fiche de rôle se termine par un carnet : les pièges déjà rencontrés et les bonnes méthodes. Quand un rôle
perd du temps sur quelque chose qui resservira, il ajoute **une ligne** à son carnet (dans le même commit que son
travail). Un carnet reste court : 15 lignes au plus ; au-delà, on fusionne ou on retire ce qui ne sert plus.
Jamais de secret, de mot de passe ni de détail privé dans un carnet (le dépôt est public).

Le studio s'occupe aussi des **applications** du patron humain (voir le catalogue) : mêmes règles, même circuit.

## Discord et avis des joueurs

Le serveur Discord du patron humain, avec son bot BobBot, sert à faire tester les jeux et à recueillir les avis.
Le rôle communication y publie les annonces (voir `.claude/agents/communication.md`) : uniquement ce qui est
validé et en ligne, plus un récap régulier s'il y a du nouveau. Les avis des joueurs, transmis par le patron
humain, alimentent les revues et les propositions.

Quand un nouveau jeu passe en test, la communication lui crée sa publication dans le forum « à-tester » du
serveur, en gardant la trame des publications déjà présentes : elle ajoute `discord/jeux/<jeu>.json` (voir
`discord/README.md`), et l'action GitHub la publie. Puis elle publie l'annonce dans #annonces.

### Modèle de proposition

```markdown
## <Titre court>
**Jeu :** <nom du jeu, ou « nouveau jeu »>   **Proposé par :** <patron humain / patron IA / rôle>
**Pourquoi :** ce que ça apporte aux joueurs, en deux ou trois phrases.
**Quoi :** ce qui change concrètement, du point de vue du joueur.
**Comment :** l'approche technique en quelques points, et les rôles qui interviennent.
**Effort :** petit (une session) / moyen (quelques sessions) / gros (à découper).
**Coût :** 0 €, ou le coût exact et pourquoi.
**Risques :** ce qui pourrait casser, ou ce qui reste incertain.
```

## Passage du patron (boîte à idées)

Deux fois par jour, une tâche planifiée fait passer le patron IA :

1. Lire les issues ouvertes du dépôt `CEEP3/studio` qui ont le label `idée` (ou un titre qui commence par 💡),
   par l'API publique : `https://api.github.com/repos/CEEP3/studio/issues?state=open&labels=idée`.
2. Ignorer celles déjà traitées : une proposition de `propositions/` contient déjà la ligne
   `**Idée d'origine :** #<numéro>`.
3. Pour chaque nouvelle idée, rédiger la proposition avec le modèle (en ajoutant la ligne `**Idée d'origine :**
   #<numéro> <lien>`), dans `propositions/AAAA-MM-JJ-titre-court.md` avec `Statut : en attente`. Si l'idée est
   impossible gratuitement ou trop floue, la rédiger quand même en le disant dans « Risques ».
4. Un seul commit `[patron] …` pour tout le passage, poussé sur `main` : le QG l'affiche dans « À décider ».
5. Rien de nouveau : ne rien committer.

Le patron ne réalise jamais une idée lors de ce passage : il ne fait que la rédiger.

## Revue d'un jeu

Une revue sert à trouver les 2 ou 3 améliorations qui comptent le plus, pas une liste de 20 détails.

1. Lire la fiche du jeu, le README, `DECISIONS.md`, le `CHANGELOG.md` et les propositions déjà ouvertes, pour ne
   pas reproposer ce qui existe ou a été refusé.
2. Le testeur fait tourner le jeu (tests, construction, et partie jouée dans un navigateur sans interface si
   possible) et note les bugs.
3. Le concepteur, le design, la logique et le son (si le jeu a du son) donnent chacun leur meilleure idée.
4. Le patron IA garde les 2 ou 3 meilleures, les rédige avec le modèle et les dépose. Un bug qui casse le jeu
   passe avant tout le reste.
