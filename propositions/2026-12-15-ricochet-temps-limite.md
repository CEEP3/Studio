Statut : en cours

## Temps limite par manche en multijoueur
**Jeu :** Ricochet   **Proposé par :** patron humain
**Pourquoi :** aujourd'hui une manche ne finit que quand tout le monde est arrivé ou a abandonné : un joueur bloqué fait attendre tout le salon. Un chrono qui démarre quand les premiers trouvent ajoute de la tension sans presser ceux qui cherchent au début.
**Quoi :** dans le salon, l'hôte règle (1) quand le chrono démarre : dès le début, quand le 1er / 2 / 3 joueurs ont trouvé ; (2) la durée : aucune, 30 s, 1, 2, 3, 5 ou 10 min. Par défaut : quand le 1er a trouvé, 1 min. Un bandeau prévient (« Bob a trouvé ! Il vous reste 1 min »), puis un compte à rebours (orange à 30 s, rouge à 10 s). À zéro, les joueurs pas arrivés sont « hors temps » (0 point pour la manche) et la manche se termine. Si le seuil choisi ne laisse personne à minuter (ex. « 3 ont trouvé » à 3 joueurs), le jeu prend le seuil le plus proche qui a du sens, et le salon l'indique.
**Comment :** logique : réglages du salon et compte à rebours dans `ricochet.js` ; heure de départ du chrono notée et fin vérifiée par le serveur (hooks PocketBase), pour que recharger la page ne fasse pas gagner de temps. Les chargements de pages comptent dans ce temps (le score continue de les ignorer). Design : bandeau et compte à rebours. Testeur : partie à plusieurs sur la préversion. Fiche Infos mise à jour.
**Effort :** moyen (une à deux sessions).
**Coût :** 0 €.
**Risques :** décalage d'horloge entre appareils (on se cale sur l'heure du serveur) ; un joueur hors ligne au moment de la fin.

Validé par le patron humain dans la conversation du 15/12/2026.
