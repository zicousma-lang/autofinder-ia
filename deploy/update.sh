#!/usr/bin/env bash
# Met à jour le site avec la dernière version du dépôt.
set -euo pipefail
cd /opt/autofinder-ia
git pull --ff-only
docker compose up -d --build
docker image prune -f
