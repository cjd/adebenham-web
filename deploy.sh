#!/usr/bin/env bash
set -euo pipefail

export PATH="$HOME/Sync/bin/x86_64:$PATH"

TMP_DIR="$HOME/tmp/hugo"
DEST_DIR="$HOME/Sync/Website/adebenham"

rm -rf "$TMP_DIR"
hugo --destination "$TMP_DIR"
rsync -a --delete --exclude=pagefind --exclude=.stfolder "$TMP_DIR/" "$DEST_DIR/"
pagefind --site "$DEST_DIR"
