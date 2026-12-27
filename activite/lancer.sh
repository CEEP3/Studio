#!/bin/sh
# Deux programmes dans le conteneur : l'activité en temps réel (Node) et Caddy. Si l'un s'arrête, tout redémarre.
node /activite/activite.mjs &
A=$!
caddy run --config /etc/caddy/Caddyfile --adapter caddyfile &
C=$!
trap 'kill $A $C 2>/dev/null; exit 0' TERM INT
while kill -0 $A 2>/dev/null && kill -0 $C 2>/dev/null; do sleep 2; done
kill $A $C 2>/dev/null
exit 1
