# QG du studio sur le serveur CEEP3.
# 1. Préparer qg/data.json à partir du catalogue, des propositions et des annonces.
FROM node:22-alpine AS construction
WORKDIR /studio
COPY . .
RUN node scripts/qg-data.mjs

FROM caddy:2-alpine AS caddy

# 2. Servir le dossier qg/ (Caddy) et l'activité en temps réel (Node), dans le même conteneur.
FROM node:22-alpine
COPY --from=caddy /usr/bin/caddy /usr/bin/caddy
COPY Caddyfile /etc/caddy/Caddyfile
COPY activite/ /activite/
COPY --from=construction /studio/qg/ /srv/
EXPOSE 8080
CMD ["sh", "/activite/lancer.sh"]
