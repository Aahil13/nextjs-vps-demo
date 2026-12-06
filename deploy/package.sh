#!/usr/bin/env bash
# Bundle a finished build into one release archive.
set -euo pipefail

OUT="$1"
STAGE="$(mktemp -d)"
cp -r .next/standalone/. "$STAGE/"
cp -r public "$STAGE/"
cp -r .next/static "$STAGE/.next/"
tar -czf "$OUT" -C "$STAGE" .
rm -rf "$STAGE"