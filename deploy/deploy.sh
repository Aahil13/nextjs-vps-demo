#!/usr/bin/env bash
# Build on this server, then activate the result.
set -euo pipefail

REPO_DIR="$HOME/app/repo"

echo "==> Fetching latest code"
cd "$REPO_DIR"
git fetch origin main
git reset --hard origin/main

echo "==> Installing and building"
npm ci
npm run build

"$REPO_DIR/deploy/package.sh" /tmp/release.tar.gz
"$HOME/app/activate.sh" /tmp/release.tar.gz