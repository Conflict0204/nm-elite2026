#!/usr/bin/env bash
# Deploy public/ -> serveren. Kjøres fra Macen: ./deploy/deploy.sh
set -euo pipefail
cd "$(dirname "$0")/.."
SERVER="hellut@hellutserver"
DEST="/var/www/nm-elite2026"
# -rlvz (uten -p): rettigheter settes av serveren, ikke Mac-filene
rsync -rlvz --delete --exclude '.DS_Store' public/ "$SERVER:$DEST/"
# Sørg for at nginx (www-data) kan lese alt
ssh "$SERVER" "chmod -R a+rX '$DEST'"
echo "Ferdig: $DEST oppdatert."
