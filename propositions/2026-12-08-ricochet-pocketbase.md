Statut : réalisée le 8 décembre 2026 (PR ricochet n°1, 2, 3 et Studio n°7) ; validée le 8 décembre 2026 par le patron humain (Ricochet déménage sur le serveur : oui ; export : par le
serveur, le plus rapide ; risque « PC éteint = Ricochet en ligne indisponible » : accepté)

## Ricochet passe de Supabase à PocketBase, avec un compte joueur unique pour tout le studio

**Jeu :** Ricochet   **Proposé par :** patron humain (phase 3 du plan directeur), rédigé par le patron IA

**Pourquoi :** aujourd'hui, les comptes, les amis, les défis et le multijoueur de Ricochet dépendent d'un projet
Supabase gratuit, extérieur au studio, qui se met en pause après une semaine sans joueur. En passant sur PocketBase,
déjà installé sur le serveur de la maison, tout le studio est chez lui : plus de pause surprise, des salons plus
réactifs, et surtout **un seul compte joueur** (un pseudo, un mot de passe) que tous les jeux du studio pourront
utiliser.

**Quoi :** pour les joueurs, presque rien ne change.

- Même pseudo et **même mot de passe** : les comptes existants sont repris tels quels, avec leur XP, leurs Liens,
  leur cote, leurs badges, leurs objets de la boutique, leurs défis et leurs amis. Il faudra seulement se reconnecter
  une fois.
- Le multijoueur jusqu'à 8 joueurs fonctionne comme avant, mais la progression des autres s'affiche plus vite
  (en direct au lieu d'une vérification par seconde).
- Les classements (mondial, semaine, défi du jour) et le classement entre amis sont conservés.
- Ricochet déménage sur le serveur, comme les autres jeux en phase 2 :
  `https://serveur.tail43c9a7.ts.net/ricochet/`. L'ancien lien redirige et emporte la progression des joueurs sans
  compte.
- Le compte devient celui **du studio** : le même pseudo servira dans les prochains jeux (Survival Games pourra y
  rattacher sa progression, dans une proposition à part).

**Comment :**

1. **Le compte joueur unique** (collection `users` de PocketBase, déjà créée et vide) : connexion par **pseudo +
   mot de passe**, sans e-mail, comme aujourd'hui. Le compte ne contient que ce qui est commun à tous les jeux
   (pseudo, date de création). Les données de chaque jeu vont dans des collections à son nom, reliées au compte
   (`ricochet_profils`, `ricochet_manches`…). Les **amis** sont communs à tous les jeux (collection `amis`). Une
   courte notice dans le dépôt Studio expliquera aux équipes comment brancher un jeu sur ce compte (simples
   requêtes web, sans bibliothèque).
2. **La logique de Ricochet côté serveur.** Les 11 fonctions SQL de Supabase (enregistrer une manche avec le calcul
   de l'XP, des Liens, de la cote, des badges et des défis ; acheter et équiper un objet ; défis en cours ;
   classements ; amis ; pseudo libre ; supprimer son compte) sont réécrites en JavaScript dans PocketBase (« hooks »),
   avec **exactement les mêmes calculs**. Comme aujourd'hui, tous les gains sont calculés par le serveur : un joueur
   ne peut pas tricher en modifiant le jeu. Ce code vit dans le dépôt Ricochet (dossier `serveur/`) et passe en pull
   request comme le reste.
3. **Le multijoueur.** Une collection `ricochet_salons`, propre à Ricochet, remplace la table
   `ricochet_messages` : même principe (un code de salon, des messages), mais reçus **en direct** grâce au temps réel
   de PocketBase, avec la vérification par seconde gardée en secours. Un serveur de jeu WebSocket n'est pas
   nécessaire : les messages sont rares (quelques-uns par clic), le temps réel de PocketBase suffit largement pour
   8 joueurs (vérifié : il passe bien par l'adresse publique). Ménage automatique des messages de plus de 6 heures,
   limite de taille par message et limite de débit par adresse contre le spam.
4. **La reprise des données de Supabase** (5 comptes, 26 manches, boutique, défis, amis, objets) :
   - export en lecture seule, de préférence par le serveur : le patron humain recopie l'adresse de connexion de la
     base Supabase dans `~/apps/socle/.env` (le studio lui indique où la trouver), et l'export se fait sans rien modifier
     dans Supabase. Autre possibilité : il colle une requête d'export dans l'éditeur SQL de Supabase et télécharge le
     résultat ;
   - les mots de passe sont repris sous leur forme chiffrée (Supabase et PocketBase utilisent le même chiffrement,
     bcrypt) : personne ne les voit, et chacun garde le sien ;
   - l'export est refait **juste avant la bascule**, pour ne perdre aucune manche jouée entre-temps ;
   - **vérification** : les 26 manches exportées sont rejouées dans le nouveau calcul, et l'XP, les Liens et la cote
     obtenus sont comparés à ceux de Supabase. Une différence bloque la bascule.
5. **La bascule, en livraisons séparées**, chacune en pull request testée dans un vrai navigateur (comme en phase 2) :
   1. PocketBase : compte unique, collections, règles d'accès, logique de Ricochet, script de reprise (testés à
      vide, sans toucher aux joueurs) ;
   2. Ricochet sur PocketBase et sur le serveur (`/ricochet/`), testable en préversion privée pendant que Supabase
      sert encore les joueurs ;
   3. reprise des données, bascule, redirection de l'ancien lien, liens du Studio et annonce Discord.
6. **Supabase reste allumé deux semaines** après la bascule, en secours, sans être supprimé : en cas de gros
   problème, on revient en arrière en annulant les pull requests. Au bout de deux semaines, c'est le patron humain
   qui décide de supprimer le projet Supabase (règle 5 : c'est son compte).
7. **Sauvegardes** : la base PocketBase est déjà copiée chaque nuit (disque 2 To + Google Drive chiffré) : les
   comptes et les données de Ricochet le seront automatiquement.

Rôles : logique (serveur, jeu, reprise), testeur (tests dans un navigateur, comparaison des calculs),
communication (annonce et messages du forum), patron (suivi).

**Effort :** gros, découpé en 3 livraisons (voir point 5), quelques sessions.

**Coût :** 0 €. PocketBase tourne déjà sur le serveur de la maison ; Supabase reste sur son offre gratuite pendant
les deux semaines de secours.

**Risques :**

- **Le serveur de la maison devient indispensable à Ricochet en ligne.** Quand le PC est éteint (comme la nuit du
  7 au 8 décembre, éteint depuis le panneau pendant 21 h) ou en panne, les comptes, les classements et le
  multijoueur sont indisponibles ; Supabase, lui, ne s'éteignait jamais (sauf pause après une semaine sans joueur).
  Les parties solo restent jouables, avec une progression gardée sur l'appareil. Uptime Kuma prévient sur Discord
  si PocketBase tombe.
- **Réécriture de la logique de calcul** : une erreur changerait les gains. C'est pour ça que les manches
  existantes sont rejouées et comparées avant la bascule.
- **Reprise des mots de passe** : si un mot de passe ne passait pas, le joueur pourrait recréer un compte, mais
  perdrait sa progression. La reprise est testée avec un compte de test créé exprès sur Supabase avant la bascule.
- **Joueurs connectés au moment de la bascule** : ils devront se reconnecter (même pseudo, même mot de passe).
- Survival Games utilise aujourd'hui la table `ricochet_messages` pour son mode de secours : elle reste en place
  dans Supabase tant que la proposition « Survival Games : mise en relation par le serveur » n'est pas livrée.

**À décider par le patron humain, en plus de la validation :**

1. Ricochet déménage aussi sur le serveur (`/ricochet/`) pendant cette phase ? (recommandé : même adresse que
   PocketBase, plus simple et plus rapide)
2. Pour l'export : adresse de connexion dans `~/apps/socle/.env` (recommandé, rien à faire à la main ensuite), ou
   export manuel par l'éditeur SQL de Supabase ?
3. Le risque « PC éteint = Ricochet en ligne indisponible » est accepté ?
