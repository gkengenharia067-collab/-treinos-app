#!/usr/bin/env bash
# Backup Supabase (Postgres) - Linux/macOS/Git Bash
# Requer: PostgreSQL client (pg_dump) instalado e no PATH.
# Uso:
#   export DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/postgres"
#   ./scripts/backup-supabase.sh
#
# NUNCA hardcode a senha/URL no arquivo. Use vari?vel de ambiente.

set -euo pipefail

if [ -z "${DATABASE_URL:-}" ]; then
  echo "ERRO: DATABASE_URL n?o definida." >&2
  echo "Ex.: export DATABASE_URL='postgresql://USER:PASSWORD@HOST:5432/postgres'" >&2
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKUP_DIR="$SCRIPT_DIR/../backups"
mkdir -p "$BACKUP_DIR"

STAMP="$(date +"%Y-%m-%d_%H%M%S")"
FILE="$BACKUP_DIR/treina-plus_$STAMP.dump"

echo "Gerando backup em $FILE ..."
pg_dump "$DATABASE_URL" --format=custom --no-owner --no-privileges --file="$FILE"

echo "Backup conclu?do: $FILE"
echo "Guarde uma c?pia em local seguro (ex.: Google Drive / PC)."
