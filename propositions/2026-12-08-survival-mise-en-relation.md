Statut : réalisée le 8 décembre 2026 (PR survival-games n°4 et n°5) ; validée le 8 décembre 2026 par le patron humain (choix A : le mode de secours `?p2p` continue après Supabase)

## Survival Games : mise en relation des salons privés par le serveur

**Jeu :** Survival Games   **Proposé par :** patron humain (phase 3 du plan directeur), rédigé par le patron IA

**Pourquoi :** pour se retrouver dans un salon privé sans serveur de jeu (de navigateur à navigateur), Survival Games
fait passer ses messages de mise en relation par la table `ricochet_messages` du projet Supabase de Ricochet. Un jeu
dépend ainsi des installations d'un autre jeu, chez un service extérieur. Avec sa propre mise en relation sur le
serveur de la maison, Survival Games devient indépendant de Ricochet et de Supabase, qui pourra être éteint.

**Quoi :** rien ne change pour les joueurs.

- Les parties normales ne sont pas concernées : depuis la phase 2, la partie rapide et les salons privés de
  `https://serveur.tail43c9a7.ts.net/survival/` passent par le serveur de jeu de Survival Games.
- Seul le **mode de secours sans serveur de jeu** (salon privé de navigateur à navigateur, adresse avec `?p2p`)
  change de chemin pour sa mise en relation. Il se comporte exactement comme avant, en un peu plus rapide (messages
  reçus en direct au lieu d'une vérification par seconde).

**Comment :**

1. Une collection `survival_salons` dans PocketBase, **propre à Survival Games** : un code de salon, l'expéditeur
   et le message (demande d'entrée, offre et réponse WebRTC). Personne ne peut modifier ni effacer un message.
   Taille limitée par message, limite de débit par adresse contre le spam, ménage automatique des messages de plus
   de 6 heures.
2. `client/net/signal.ts` lit et écrit dans cette collection (adresse `/pb/api/…` du serveur, même adresse que le
   jeu), avec le temps réel de PocketBase, et garde la vérification par seconde en secours. Le reste du jeu
   (`p2p.ts`, les parties) ne change pas.
3. Test dans un vrai navigateur : deux navigateurs se retrouvent dans un salon `?p2p` par la nouvelle mise en
   relation et jouent une partie ; les 31 tests du jeu restent verts.
4. Une pull request dans le dépôt Survival Games ; la collection est créée dans PocketBase par la même livraison.

Rôles : logique (mise en relation), testeur (salon à deux navigateurs).

**Effort :** petit (une session).

**Coût :** 0 €.

**Risques :**

- Le mode `?p2p` dépend alors du serveur de la maison pour la mise en relation ; mais c'est déjà le cas de toute
  la version serveur du jeu.
- Indépendant de la proposition Ricochet : peut être livré avant, après, ou seul. Tant qu'il n'est pas livré, la
  table `ricochet_messages` de Supabase doit rester en place.
