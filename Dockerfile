# QG du studio sur le serveur CEEP3.
# 1. Préparer qg/data.json à partir du catalogue, des propositions et des annonces.
FROM node:20-alpine AS construction
WORKDIR /studio
COPY . .
RUN node scripts/qg-data.mjs

# 2. Servir le dossier qg/.
FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=construction /studio/qg/ /srv/
EXPOSE 8080
