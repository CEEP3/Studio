Statut : en cours (licence Wikipédia, pages légales et Cloudflare en ligne, PR ricochet n°6 et n°8 ; restent le domaine, l'appli Android et la communication) ; validé (8/12/2026, avec les choix listés dans « Décisions prises »)

## Ricochet : dossier de lancement public

**Jeu :** Ricochet   **Proposé par :** patron humain (phase 5 du plan directeur), rédigé par le patron IA et la communication
**Annexe :** `propositions/2026-12-08-ricochet-lancement-pages-legales.md` (brouillons des trois pages obligatoires)

**Pourquoi :** aujourd'hui, Ricochet est servi par le serveur de la maison derrière une adresse technique
(`serveur.tail43c9a7.ts.net/ricochet/`) et n'est connu que du Discord du studio. Pour en faire un vrai projet ouvert à
tous, il lui faut une adresse simple, les pages légales qu'exige un site avec des comptes joueurs, une présence sur
Android et un plan pour se faire connaître. Rien n'a été acheté ni créé : ce dossier prépare des décisions.

**Effort :** gros (à découper) : environ 8 semaines, en suivant le plan de communication (partie 5).
**Coût :** 0 € tant que rien n'est décidé. Si tout est retenu : environ **10 € par an** (domaine) et **25 $ une fois**
(compte Google Play), plus l'électricité du serveur déjà payée (environ 11 € par mois avec l'extinction de nuit).

---

## 0. Deux points à régler avant tout lancement

1. **L'extinction de nuit (3 h → 12 h 30) coupe le jeu 9 h 30 par jour.** Pour un jeu public, c'est rédhibitoire :
   un joueur qui ouvre le lien le matin trouve une page morte. Trois options :
   - **A. Recommandé : servir les pages du jeu par Cloudflare Pages** (gratuit, toujours en ligne). Sans compte, le jeu
     marche alors 24 h/24 : il ne parle qu'à Wikipédia. Seuls les comptes, le classement et le multijoueur
     s'arrêtent la nuit, avec un message clair (« Le serveur des comptes se repose jusqu'à 12 h 30 : tu peux jouer
     sans compte en attendant »). Coût : 0 €, mais il faut un compte Cloudflare (le même que pour la partie 2).
   - B. Arrêter l'extinction de nuit : environ +7 € par mois d'électricité.
   - C. Réduire la plage (par exemple 4 h → 8 h) : environ +4 € par mois.
2. **Le nom « Ricochet » est très répandu** : jeu de société *Ricochet Robots*, plusieurs applis « Ricochet » sur
   Google Play, des jeux vidéo du même nom. Ce n'est pas interdit, mais ça peut poser problème au moment de la
   publication sur Google Play ou du dépôt d'une marque, et ça rend le jeu difficile à trouver par une recherche.
   Avant de choisir un domaine, une recherche gratuite sur la base des marques de l'INPI (data.inpi.fr) est
   conseillée. Les noms de domaine ci-dessous ajoutent un mot (« wiki », « jeu ») pour se distinguer.

---

## 1. Trois noms de domaine possibles

Vérification de disponibilité faite le 8 décembre 2026 dans l'annuaire public des domaines (RDAP). Un domaine libre
aujourd'hui peut être pris demain : ce n'est pas une réservation. `ricochet.fr`, `ricochet.app`, `ricochet.fun` et
`playricochet.com` sont déjà pris.

| Domaine | Prix 1re année | Renouvellement | Où l'acheter | Pour / contre |
|---|---|---|---|---|
| **ricochetwiki.com** (recommandé) | ≈ 10,50 $ (≈ 9,50 €) | ≈ 10,50 $/an, à prix coûtant | Cloudflare Registrar | Compris partout dans le monde ; tout chez Cloudflare (domaine, tunnel, pages) : un seul compte, le plus simple ; « wiki » dit tout de suite de quoi il s'agit. |
| **ricochet-jeu.fr** | ≈ 6 € TTC | ≈ 9,35 € TTC/an | OVHcloud (Cloudflare ne vend pas les .fr) | Très français, pas cher ; il faut ensuite confier la gestion DNS à Cloudflare (gratuit, un réglage chez OVH). Le .fr demande une adresse dans l'Union européenne (ok). |
| **ricochet.wiki** | ≈ 1 à 3 $ (promotion) | ≈ 25 à 27 $/an | Porkbun ou OVHcloud | Le plus court et le plus original ; mais le renouvellement coûte 2,5 fois plus, et l'extension est peu connue (risque de fautes de frappe). |

Écarté : **ricochet.game**, libre mais **≈ 300 € la première année et 400 à 600 € par an ensuite**.

Le prix du .com est « à prix coûtant » chez Cloudflare (tarif du registre + redevance ICANN) ; à confirmer au moment de
l'achat, il varie de quelques centimes. Le prix du .fr vient des grilles relevées en 2026 (4,99 € HT puis 7,79 € HT).

**Un mot sur « wiki » :** c'est un mot courant, il n'appartient à personne. En revanche, « Wikipédia » et les logos de
Wikimedia sont des marques : ni le domaine ni le logo du jeu ne doivent les utiliser, et le site doit dire que Ricochet
n'est pas lié à Wikimédia (voir les pages légales).

---

## 2. Passage de Tailscale Funnel à Cloudflare Tunnel pour ce domaine

**Principe :** un petit programme gratuit de Cloudflare (`cloudflared`) tourne sur le serveur et ouvre lui-même une
connexion sortante vers Cloudflare. Les joueurs vont sur `ricochetwiki.com`, Cloudflare leur répond et fait passer
les requêtes dans ce tunnel. **Aucun port à ouvrir sur la box, aucun changement du pare-feu ni de SSH.**

**Ce qui ne change pas :** Tailscale reste en place, Funnel compris, pour les autres jeux et pour l'accès privé
(panneau, PocketBase, Kuma). On ajoute un chemin ; on n'en retire aucun. Plus tard, si tu le décides, les autres jeux
pourront passer sur le domaine (par exemple `ricochetwiki.com` pour Ricochet seulement, ou un domaine du studio).

**Étapes (ce que tu fais toi-même est marqué 👤) :**

1. 👤 Créer un compte Cloudflare gratuit et acheter (ou rattacher) le domaine.
2. 👤 Dans Cloudflare, « Zero Trust » → « Networks » → « Tunnels » → créer un tunnel « ceep3 », type
   `cloudflared`. Cloudflare donne un **jeton** : tu le colles dans `~/apps/socle/.env` (`CLOUDFLARE_TUNNEL_TOKEN`),
   jamais sur GitHub.
3. Claude ajoute au `compose.yml` du socle un service `cloudflared` (image officielle, `restart: unless-stopped`, logs
   limités, réseau de l'hôte, aucun port ouvert) qui lit ce jeton.
4. 👤 Dans le tunnel, une « route publique » : `ricochetwiki.com` → `http://127.0.0.1:8080` (la porte d'entrée Caddy).
5. Claude ajoute dans le Caddyfile un site pour ce domaine :
   - `/` → Ricochet (127.0.0.1:3014) ; `/pb/*` → PocketBase. Le jeu utilise déjà des chemins relatifs
     (`../pb/api`), il marche donc à la racine sans changement ;
   - **l'adresse réelle du joueur** vient de l'en-tête `CF-Connecting-IP` posé par Cloudflare (à la place de celui de
     Tailscale) : c'est ce qui permet à PocketBase de garder ses limites anti-spam par joueur ;
   - l'ancien lien `serveur.tail43c9a7.ts.net/ricochet/` redirige vers le domaine, en emportant les données de
     l'appareil (même mécanisme que pour le déménagement depuis GitHub Pages).
6. Réglages Cloudflare (gratuits) : HTTPS forcé ; pas de cache sur `/pb/*` ; cache normal pour les pages du jeu ;
   protection anti-robots de base.
7. Option A de la partie 0 : la même zone Cloudflare publie les pages du jeu par **Cloudflare Pages**
   (automatiquement depuis le dépôt `CEEP3/ricochet` à chaque fusion), et seul `/pb/*` passe par le tunnel.
8. Uptime Kuma : une sonde de plus sur `https://ricochetwiki.com/` (vue de l'extérieur).

**Limites à connaître :**
- L'offre gratuite de Cloudflare suffit largement (pas de limite de trafic pour un site web normal).
- Cloudflare voit passer le trafic (il déchiffre le HTTPS pour le servir) : c'est un **sous-traitant** à citer dans
  la politique de confidentialité.
- Le serveur reste un PC de 2008 avec la connexion de la maison : quelques centaines de joueurs en même temps, oui ;
  des milliers d'un coup (passage chez un gros streamer), il saturerait. L'option A (pages chez Cloudflare)
  protège justement de ce cas pour les joueurs sans compte.

---

## 3. Les pages obligatoires

Les trois brouillons sont dans l'annexe `2026-12-08-ricochet-lancement-pages-legales.md`, prêts à adapter. Ils
seront servis en pages simples (`/mentions-legales`, `/confidentialite`, `/conditions`), liés en bas de chaque
écran du jeu et depuis la fiche Google Play.

**Ce qu'il faut savoir :**

- **Mentions légales (loi pour la confiance dans l'économie numérique, LCEN).** Un particulier qui publie un site
  sans activité professionnelle peut rester anonyme envers le public, **à condition** d'avoir donné son identité à son
  hébergeur, dont on publie alors les coordonnées. **Difficulté propre au studio : l'hébergeur, c'est toi** (serveur à
  la maison). Trois façons de faire, à choisir :
  - publier ton nom et un moyen de contact (adresse e-mail dédiée), sans adresse postale : c'est ce que font la plupart
    des projets amateurs, mais ce n'est pas strictement conforme ;
  - avec l'option A (pages chez Cloudflare Pages), Cloudflare devient l'hébergeur des pages du site : l'anonymat
    envers le public redevient possible, Cloudflare ayant ton identité ;
  - faire vérifier le point gratuitement (point-justice / maison de justice et du droit près de chez toi).
  Dès qu'il y a des revenus (partie 6), l'anonymat n'est plus possible : nom, adresse et numéro SIRET deviennent
  obligatoires.
- **Politique de confidentialité (RGPD).** Ricochet traite peu de données, et c'est un atout : pseudo, mot de passe
  chiffré, progression, parties (trajets, temps, scores), liste d'amis, messages des salons multijoueur (effacés
  après 6 h), adresse IP dans les journaux techniques et pour les limites anti-spam. **Pas de pub, pas de mesure
  d'audience, pas de cookie de suivi** : **pas de bandeau de consentement nécessaire** (le stockage sur l'appareil
  sert seulement au jeu et à la connexion, ce que la CNIL dispense de consentement). Points à citer :
  - les **sous-traitants** : Cloudflare (si tunnel), Google Drive (sauvegardes chiffrées de la base, 14 jours),
    Discord non (aucune donnée de jeu n'y part) ;
  - **Wikipédia** : le jeu charge les articles directement depuis `fr.wikipedia.org` ; Wikimédia voit donc l'adresse
    IP du joueur (politique de confidentialité de la Wikimedia Foundation) ;
  - **Supabase** (ancien hébergeur) garde une copie jusqu'à sa suppression, à décider le 22 décembre : à mentionner
    tant qu'il existe, puis à retirer ;
  - **suppression du compte** : déjà possible dans le jeu (Profil → Supprimer mon compte, effet immédiat, avec les
    données de jeu) ; il faut aussi une **page web** qui explique comment faire (exigée par Google Play) ;
  - **mineurs** : un jeu de culture générale attire des collégiens. Le compte est nécessaire pour fournir le service
    (pas de consentement parental requis pour cette base légale), mais le texte doit être lisible par un ado ;
  - **durées** : à fixer et à appliquer pour de vrai. Proposé : comptes inactifs depuis 3 ans supprimés après un
    message dans le jeu ; journaux techniques 7 jours (à régler dans PocketBase, aujourd'hui sa valeur par défaut).
- **Conditions d'utilisation.** Pas obligatoires au sens strict pour un jeu gratuit, mais **indispensables en
  pratique** dès qu'il y a des comptes publics et du multijoueur : pseudos interdits (insultes, usurpation), triche,
  droit de supprimer un compte, aucune garantie de disponibilité (serveur amateur), pas de responsabilité sur le
  contenu de Wikipédia.
- **Licence de Wikipédia (à corriger dès maintenant, lancement ou pas).** Les articles affichés sont sous licence
  **CC BY-SA 4.0** : le jeu doit citer la source et la licence là où il affiche le texte. Aujourd'hui, aucune mention
  n'apparaît dans le jeu. Correction prévue : une ligne « Article de Wikipédia, licence CC BY-SA 4.0 » avec un lien
  vers l'article et son historique sous chaque page affichée, et une mention « Ricochet n'est pas affilié à la
  Wikimedia Foundation ».

---

## 4. Version Android avec Capacitor, et Google Play

### 4.1 L'appli

- **Capacitor** emballe le jeu web dans une vraie appli Android. On embarque les fichiers du jeu dans l'appli (et non
  une simple fenêtre vers le site) : l'appli s'ouvre même hors connexion sur son menu, et elle a plus de chances de
  passer la règle Google « fonctionnalité minimale », qui refuse les applis qui ne sont qu'un site emballé.
- **Ajouts propres à l'appli**, pour justement aller au-delà d'un site :
  - **notification locale du défi du jour** (à l'heure choisie par le joueur, sans serveur de notifications) ;
  - bouton retour d'Android géré (fermer la fenêtre, revenir au menu) ;
  - **liens de défi** (`ricochetwiki.com/#defi=…`) qui ouvrent directement l'appli si elle est installée (fichier
    `assetlinks.json` sur le domaine) ;
  - icône, écran de démarrage, mode sombre suivant le téléphone.
- **Changements dans le jeu :** l'adresse de PocketBase devient l'adresse complète du domaine quand le jeu tourne dans
  l'appli ; tout le reste est partagé (un seul code pour le site et l'appli).
- **Construction gratuite** par GitHub Actions : à chaque version, l'action produit le fichier `.aab` signé pour Google
  Play et un `.apk` téléchargeable dans les Releases du dépôt. La **clé de signature** est créée une fois, rangée dans
  les secrets du dépôt et dans les sauvegardes chiffrées du serveur (la perdre empêcherait toute mise à jour).
- **Exigence technique 2026 :** depuis le 31 août 2026, Google Play exige que les applis ciblent **Android 16
  (API 36)**. Capacitor le permet ; il faudra suivre la montée annuelle (API 37 attendue vers août 2027).

### 4.2 Google Play, étape par étape (👤 = toi)

1. 👤 **Compte développeur « personnel »** : 25 $ une fois (le seul achat de cette partie), vérification d'identité
   (pièce d'identité), et **un téléphone Android** pour prouver l'accès à un appareil. Il faut être majeur.
2. Fiche de l'appli, préparée par la communication et le design : nom, description courte et longue, icône 512 px,
   bannière 1024 × 500, au moins 4 captures d'écran téléphone, catégorie « Jeux → Questions-réponses » ou « Mots ».
3. **Questionnaires obligatoires**, préremplis par le patron IA pour que tu n'aies qu'à vérifier :
   - **sécurité des données** (« Data safety ») : données collectées (pseudo, progression, IP), chiffrement en transit,
     suppression possible ;
   - **classification du contenu** (IARC) : a priori « PEGI 3 », mais le texte des articles de Wikipédia n'est pas
     filtré : il faut le dire honnêtement (« contenu généré par des tiers, non modéré »), ce qui peut relever la
     classification ;
   - **public cible** : proposé « 13 ans et plus ». Inclure les moins de 13 ans fait entrer l'appli dans le programme
     « Familles », beaucoup plus exigeant (contenu des articles non filtrable) ;
   - **URL de la politique de confidentialité** et **URL de suppression de compte** (partie 3).
4. **Test fermé obligatoire** pour les nouveaux comptes personnels : **au moins 12 testeurs inscrits sans interruption
   pendant 14 jours** avant de pouvoir demander la mise en production. Si un testeur se désinscrit en route, le
   compteur peut repartir à zéro : viser **15 à 20 testeurs** recrutés sur le Discord (semaines 3 à 5 du plan).
   Google peut refuser si les testeurs n'ont pas vraiment joué : leur demander de jouer quelques fois par semaine.
5. Demande de **mise en production**, examen par Google (quelques jours), puis publication.
6. Si un jour l'appli rapporte de l'argent (partie 6), Google demande le statut de **« professionnel »** (règlement
   européen sur les services numériques) : nom, **adresse et téléphone affichés publiquement** sur la fiche.

**Alternatives gratuites, sans Google Play :** l'appli installable (PWA) existe déjà et suffit à beaucoup de joueurs ;
le `.apk` peut être proposé sur la page itch.io et dans les Releases GitHub (installation manuelle, moins rassurante
pour le grand public).

**Durée :** environ 1 session pour l'appli, puis 4 à 6 semaines de calendrier à cause du test fermé.

---

## 5. Plan de communication sur 8 semaines

**Message central :** « Relie deux pages Wikipédia en un minimum de clics. Un défi par jour, le même pour tout le
monde. » Le **défi du jour** est le moteur, comme pour les jeux de mots quotidiens : un résultat à partager en une
ligne (le bouton « Copier le résultat » existe déjà, avec ses carrés 🟦🟥).

**Cible :** francophones (le jeu utilise Wikipédia en français). Les communautés anglophones viendraient seulement
avec une version anglaise (idée pour plus tard : le même jeu sur en.wikipedia.org).

**Règle d'or :** dans chaque communauté, **lire les règles d'autopromotion avant de poster**, poster une seule fois, en
tant que créateur, et répondre aux commentaires. Pas de compte créé à ta place : la communication rédige les messages,
toi tu les publies (ou tu les confies à quelqu'un).

| Semaine | Objectif | Actions |
|---|---|---|
| **1. Préparer** | Être prêt à accueillir | Domaine et tunnel en place, pages légales en ligne, mention de licence Wikipédia. Kit de présentation : 3 captures, une vidéo de 20 s d'une partie, une phrase d'accroche, un texte court et un long. Page **itch.io** (gratuite) qui renvoie vers le jeu. |
| **2. Lancement en douceur** | Premiers vrais joueurs, premiers retours | Annonce sur le Discord du studio et à l'entourage. **BobBot publie chaque matin le défi du jour** dans un salon dédié (à ajouter au bot), et le classement de la veille. Correction rapide des premiers bugs. |
| **3. Recruter les testeurs Android** | 15 à 20 testeurs pour le test fermé | Appel sur le Discord, avec un rôle « Testeur Android ». Début du test fermé de 14 jours (si le compte Google Play est créé). |
| **4. Lancement public** | Se faire connaître des joueurs de jeux web | Publication sur **Reddit** (sous-forums francophones de jeux et de projets personnels, selon leurs règles), forums **jeuxvideo.com** (jeux web / projets), **LinuxFr.org** (le serveur auto-hébergé et le code intéressent ce public). Message court : le principe, le lien, une capture. |
| **5. Communautés Wikipédia** | Plaire aux amoureux de Wikipédia sans les spammer | Un seul message, respectueux, sur le **Bistro** de Wikipédia en français (rubrique dédiée aux annonces) ; prise de contact avec **Wikimédia France** (l'association s'intéresse aux usages ludiques et pédagogiques de Wikipédia) ; présence sur **Mastodon**, où beaucoup de wikipédiens sont actifs. Angle : « un jeu qui fait découvrir des articles ». |
| **6. Vidéo courte et streamers** | Toucher un public plus jeune | Format « course Wikipédia » : vidéos courtes (TikTok, YouTube Shorts, Instagram) de parcours absurdes (« de *Fromage* à *Trou noir* en 4 clics »). Lien de défi personnalisé à proposer à 5 ou 10 petits streamers francophones qui font déjà des courses Wikipédia. |
| **7. Android** | Sortie sur Google Play | Mise en production après le test fermé ; annonce sur Discord et réseaux ; lien de la fiche dans le jeu. |
| **8. Bilan et premier tournoi** | Fidéliser | **Tournoi d'une semaine** sur le défi du jour (classement hebdomadaire, cadre ou thème exclusif en récompense) ; bilan chiffré ; décision sur la suite (version anglaise, revenus). |

**Chaque semaine, en continu :** publication automatique du défi du jour sur Discord ; un récapitulatif hebdomadaire
(meilleurs scores, parcours le plus court) ; réponses aux avis ; les retours alimentent les propositions du studio.

**Mesurer sans mouchard :** pas d'outil de mesure d'audience (pas de bandeau cookies). Les chiffres viennent de la base
du jeu, sur une carte du panneau : comptes créés, joueurs du défi du jour, parties par jour, joueurs revenus après 1 et
7 jours.

**Objectifs réalistes à 8 semaines :** pour un jeu sans budget publicitaire, **50 à 150 joueurs par jour sur le défi
du jour et 300 à 800 comptes** serait un bon résultat. Un passage chez un streamer connu peut multiplier ces chiffres
par dix pendant quelques jours, sans garantie que ça dure.

---

## 6. Modèles de revenus adaptés à Ricochet

Rappel : le studio a pour règle « zéro euro dépensé », pas « zéro euro gagné ». Le jeu ne coûte presque rien (domaine
≈ 10 €/an, électricité déjà payée). **Aucun modèle ne doit rendre le jeu moins agréable ni donner d'avantage au
classement** (sinon la confiance dans la cote, travaillée en décembre, disparaît).

Hypothèse de calcul : **1 000 joueurs actifs par mois** (ordre de grandeur optimiste à quelques mois).

### A. Dons (recommandé pour commencer)

- **Quoi :** un bouton « Soutenir Ricochet » discret (Profil et fin de partie) vers **Liberapay** (association
  française, sans commission sur les dons, frais de paiement seulement) ou **Ko-fi** (0 % de commission sur les dons
  ponctuels, frais Stripe/PayPal). Remerciement : un badge « Soutien » sans effet sur le jeu.
- **Réaliste :** 0,5 à 1 % des joueurs actifs donnent un jour, 3 € en moyenne : **5 à 30 € par mois**, très irrégulier.
- **Obligations :** compte de paiement (Stripe ou PayPal) à ton nom, **majeur** ; ces sommes sont des **revenus à
  déclarer** aux impôts (même modestes) ; pas de reçu fiscal possible (ce n'est pas une association d'intérêt
  général). Pas de statut d'entreprise tant que ça reste occasionnel ; mentions légales avec ton identité réelle.

### B. « Pack Soutien » cosmétique (si le public grandit)

- **Quoi :** un achat unique de 2,99 € qui débloque des **thèmes et cadres exclusifs** dans la boutique existante
  (aucun avantage de score, aucun Lien gagné plus vite). Sur le web, paiement par Stripe ; dans l'appli Android,
  **paiement Google Play obligatoire** (commission de 15 %).
- **Réaliste :** 1 à 2 % des joueurs actifs achètent : **25 à 50 € par mois** bruts à 1 000 joueurs actifs, moins les
  commissions (≈ 2 % sur le web, 15 % sur Google Play) et les cotisations sociales.
- **Obligations (les plus lourdes) :**
  - c'est une **activité commerciale** : statut de **micro-entrepreneur** (inscription gratuite sur le site de
    l'URSSAF), cotisations sociales sur le chiffre d'affaires (autour de 21 à 22 % pour une vente de services
    numériques), numéro SIRET dans les mentions légales ;
  - **TVA** : franchise en base tant que le chiffre d'affaires reste sous le seuil légal (pas de TVA à facturer),
    sous réserve du suivi des règles européennes pour les ventes à des particuliers d'autres pays (seuil de
    10 000 € par an dans l'UE) ;
  - **conditions générales de vente**, facture, et **droit de rétractation** (le joueur doit y renoncer expressément
    pour recevoir le contenu tout de suite) ;
  - Google Play : statut « professionnel » avec **adresse et téléphone publics** (partie 4).

### C. Publicité (déconseillée)

- **Quoi :** bannières Google AdSense sur le site, AdMob dans l'appli, ou publication sur des portails de jeux web
  (Poki, CrazyGames) qui partagent leurs revenus publicitaires.
- **Réaliste :** pour un petit public francophone, **10 à 40 € par mois** à 1 000 joueurs actifs ; AdSense ne paie
  qu'à partir de 70 € cumulés.
- **Obligations et inconvénients :** **bandeau de consentement aux cookies** conforme CNIL (outil certifié), politique
  de confidentialité beaucoup plus lourde, pas de publicité ciblée pour les mineurs (public probable du jeu),
  revenus à déclarer et statut professionnel si c'est régulier. Surtout : des pubs au milieu des articles gâchent le
  principe du jeu. Les portails (Poki, CrazyGames) peuvent en revanche être un bon **canal de découverte** : à
  regarder plus tard, séparément.

**Recommandation :** **A dès le lancement** (simple, aucune obligation lourde, montre qui tient au jeu) ; **B
seulement si** le jeu dépasse durablement 2 000 joueurs actifs par mois ; **C non**.

---

## Risques

- **Disponibilité :** serveur amateur, une seule machine, une seule connexion ; l'option A (pages chez Cloudflare) en
  limite les effets.
- **Charge :** un afflux soudain pourrait saturer le PC de 2008, surtout PocketBase et le multijoueur.
- **Modération :** pseudos et salons multijoueur publics : prévoir un moyen de signaler et de supprimer un compte
  (depuis l'administration de PocketBase, déjà possible).
- **Google Play :** refus possible pour « fonctionnalité minimale » ou à cause du contenu non filtré de Wikipédia ;
  le test fermé de 14 jours peut devoir être recommencé.
- **Nom :** conflit possible avec d'autres « Ricochet » (partie 0).
- **Juridique :** ce dossier n'est pas un avis d'avocat ; les points marqués « à vérifier » le sont vraiment.

## Décisions attendues du patron humain

1. **Extinction de nuit** : option A (pages chez Cloudflare, recommandé), B (plus d'extinction) ou C (plage réduite) ?
2. **Domaine** : `ricochetwiki.com` (recommandé), `ricochet-jeu.fr`, `ricochet.wiki`, ou un autre nom ?
3. **Cloudflare Tunnel** : on y va (tu crées le compte et le tunnel, Claude fait le reste) ?
4. **Mentions légales** : nom et e-mail de contact publiés, anonymat via l'option A, ou vérification préalable ?
5. **Android** : appli Capacitor et Google Play (25 $), seulement l'`.apk` gratuit, ou pas pour l'instant ?
6. **Plan de communication** : on le suit tel quel, avec quelle date pour la semaine 1 ?
7. **Revenus** : dons (A) au lancement, rien pour l'instant, ou autre ?
8. **À faire tout de suite quoi qu'il arrive (proposé) :** la mention de licence de Wikipédia et le « non affilié à
   Wikimédia » dans le jeu.

### Décisions prises

**Avancement (8/12/2026) : en pause à la demande du patron humain.** Fait : licence Wikipédia, pages légales,
Cloudflare Workers (https://ricochet.ceep3.workers.dev). Prochaine étape à la reprise : semaine 1 du plan de
communication (kit de présentation, page itch.io).


- **5. Android (8/12/2026) : pas pour l'instant.** Ricochet reste un site web (avec l'appli installable déjà
  existante). Pas de Capacitor, pas de Google Play, pas d'`.apk`. Conséquence sur le plan de communication :
  la semaine 3 (testeurs Android) et la semaine 7 (sortie Google Play) sont à remplacer.
- **Budget (8/12/2026) : aucune dépense pour l'instant.** Donc pas de nom de domaine (décision 2 : aucun) et pas de
  Cloudflare Tunnel (décision 3 : sans objet, il demande un domaine). Ricochet reste à son adresse actuelle ;
  l'option A de la nuit reste possible gratuitement avec l'adresse offerte par Cloudflare Pages (`….pages.dev`),
  qui demande seulement un compte Cloudflare gratuit.
- **1. Nuit (8/12/2026) : option A**, pages du jeu sur Cloudflare Pages (adresse gratuite `….pages.dev`), comptes et
  multijoueur toujours sur le serveur (endormis la nuit, avec un message clair).
- **4. Mentions légales : anonymat pour l'instant**, Cloudflare Pages étant l'hébergeur des pages ; contact sans
  adresse e-mail personnelle.
- **6. Plan de communication : dès que possible**, avec les semaines 3 et 7 remplacées (corrections d'après les
  premiers retours ; défis à thème).
- **7. Revenus : aucun** (8/12/2026). Les dons ont été écartés : ils auraient obligé à publier l'identité de
  l'éditeur (incompatible avec l'anonymat choisi en 4).
- **8. Licence de Wikipédia : oui**, tout de suite.

## Sources consultées (décembre 2026)

- Disponibilité des domaines : annuaires RDAP publics (rdap.org, Verisign, AFNIC, CentralNic, nic.wiki), le 8/12/2026.
- Prix .com : https://www.cloudflare.com/products/registrar/ (vente à prix coûtant) ; ordre de grandeur 10,44 $ relevé par plusieurs comparatifs 2026.
- Prix .fr : https://hackceleration.com/fr/labs/meilleur/nom-de-domaine (OVHcloud 4,99 € HT puis 7,79 € HT).
- Prix .wiki : https://www.ovhcloud.com/en/domains/tld/wiki/ et https://porkbun.com/tld/wiki.
- Prix .game : https://www.gandi.net/domain/price/detail/game/ et https://www.ovhcloud.com/en/domains/tld/game/.
- Test fermé Google Play : https://support.google.com/googleplay/android-developer/answer/14151465.
- Niveau d'API exigé : https://developer.android.com/google/play/requirements/target-sdk.
