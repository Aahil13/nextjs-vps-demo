#!/usr/bin/env bash
# Build the latest code from main and switch to it.
set -euo pipefail

APP_DIR="$HOME/app"
REPO_DIR="$APP_DIR/repo"
RELEASES_DIR="$APP_DIR/releases"
RELEASE="$(date +%Y%m%d%H%M%S)"
NEW="$RELEASES_DIR/$RELEASE"
KEEP=5

echo "==> Fetching latest code"
cd "$REPO_DIR"
git fetch origin main
git reset --hard origin/main

echo "==> Installing and building"
npm ci
npm run build

echo "==> Creating release $RELEASE"
mkdir -p "$NEW"
cp -r .next/standalone/. "$NEW/"
cp -r public "$NEW/"
cp -r .next/static "$NEW/.next/"

echo "==> Switching to the new release"
ln -sfn "$NEW" "$APP_DIR/current.tmp"
mv -T "$APP_DIR/current.tmp" "$APP_DIR/current"
sudo systemctl restart nextjs

echo "==> Checking the app responds"
for i in $(seq 1 10); do
  if curl -fsS -o /dev/null http://127.0.0.1:3000/; then
    echo "==> Deployed $RELEASE"
    break
  fi
  if [ "$i" -eq 10 ]; then
    echo "!! App did not respond. Roll back with ~/app/rollback.sh"
    exit 1
  fi
  sleep 1
done

echo "==> Removing old releases (keeping $KEEP)"
CURRENT="$(readlink -f "$APP_DIR/current")"
ls -1d "$RELEASES_DIR"/* | sort | head -n -"$KEEP" | grep -vx "$CURRENT" | xargs -r rm -rf || true