#!/usr/bin/env bash
# Switch back to the release before the current one.
set -euo pipefail

APP_DIR="$HOME/app"
CURRENT="$(readlink -f "$APP_DIR/current")"
PREVIOUS="$(ls -1d "$APP_DIR"/releases/* | sort | grep -B1 -x "$CURRENT" | head -n 1)"

if [ "$PREVIOUS" = "$CURRENT" ]; then
  echo "!! No older release to roll back to"
  exit 1
fi

ln -sfn "$PREVIOUS" "$APP_DIR/current.tmp"
mv -T "$APP_DIR/current.tmp" "$APP_DIR/current"
sudo systemctl restart nextjs
echo "==> Rolled back to $(basename "$PREVIOUS")"