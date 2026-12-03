# Ricochet

**Dépôt :** [CEEP3/ricochet](https://github.com/CEEP3/ricochet)   **Jouer :** <https://ceep3.github.io/ricochet/>

## Vision

Une course de culture générale et de flair : partir d'une page Wikipédia et atteindre une page cible uniquement
par les liens des articles, en un minimum de clics et de temps. C'est rapide, rejouable à l'infini, et drôle à
plusieurs parce qu'on compare les chemins absurdes de chacun.

## Ce qui existe

- Partie rapide (facile, normal, expert ; 1, 3 ou 5 manches), Défi du jour, Défier un ami.
- Multijoueur en direct jusqu'à 8 dans un salon à code.
- Comptes facultatifs (pseudo et mot de passe, sans e-mail), XP, niveaux, monnaie « Liens », défis du jour et de
  la semaine, badges, boutique de cosmétiques, classements.

Le détail des règles et du score est dans le README du dépôt.

## Technique

- Trois fichiers statiques sans dépendance : `index.html`, `ricochet.css`, `ricochet.js`.
- Articles via l'API publique de Wikipédia en français, appelée depuis le navigateur.
- Supabase (offre gratuite) : multijoueur (table `ricochet_messages`) et comptes. Scripts SQL à la racine du
  dépôt, exécutés par le patron humain.
- Publication sur GitHub Pages à chaque mise à jour de `main`.

## Contraintes

- Rester sans dépendance et sans étape de construction.
- Le projet Supabase gratuit se met en pause après une semaine sans activité : à garder en tête.
- La table `ricochet_messages` sert aussi à la mise en relation des salons privés de Survival Games : ne pas la
  casser ni la renommer.

## Consignes pour l'équipe

- **Concepteur :** le cœur du jeu, c'est la course. Les nouveautés doivent la rendre plus tendue ou plus drôle,
  pas la noyer sous les systèmes de progression.
- **Design :** les pages Wikipédia s'affichent dans le jeu ; les habillages (sépia, nuit, parchemin, terminal)
  doivent rester lisibles.
- **Logique :** tout calcul de gain se fait côté Supabase, jamais seulement dans le navigateur.
- **Son :** le jeu n'a pas de son pour l'instant. Toute proposition de son doit rester discrète et désactivable.
- **Testeur :** tester avec et sans compte, et en multijoueur avec plusieurs onglets.

## Pistes déjà évoquées

- Un salon public toujours ouvert où les manches s'enchaînent, que l'on rejoint en un clic sans code.

## Historique

- 2026-12 : fiche créée à l'ouverture du studio.
