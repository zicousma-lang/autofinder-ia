#!/usr/bin/env bash
# Installation d'AutoFinder IA sur un serveur Ubuntu/Debian neuf.
# Usage : sudo bash install.sh mon-domaine.fr
set -euo pipefail

DOMAIN="${1:?Usage: sudo bash install.sh mon-domaine.fr}"
REPO="${REPO:-https://github.com/zicousma-lang/autofinder-ia.git}"
BRANCH="${BRANCH:-main}"
DIR="/opt/autofinder-ia"

if [ "$(id -u)" -ne 0 ]; then echo "Lance ce script avec sudo."; exit 1; fi

echo "==> Mise à jour du système"
apt-get update -y
apt-get install -y ca-certificates curl git ufw

if ! command -v docker >/dev/null 2>&1; then
  echo "==> Installation de Docker"
  curl -fsSL https://get.docker.com | sh
fi
systemctl enable --now docker

echo "==> Pare-feu (SSH, HTTP, HTTPS)"
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw allow 443/udp
ufw --force enable

echo "==> Récupération du code"
if [ -d "$DIR/.git" ]; then
  git -C "$DIR" pull --ff-only
else
  git clone --branch "$BRANCH" "$REPO" "$DIR"
fi
cd "$DIR"
echo "DOMAIN=$DOMAIN" > .env

echo "==> Lancement"
docker compose up -d --build

echo
echo "Terminé. Le site sera disponible sur https://$DOMAIN"
echo "(le certificat HTTPS est obtenu automatiquement dès que le DNS pointe vers ce serveur)."
