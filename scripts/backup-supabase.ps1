# Backup Supabase (Postgres) - Windows PowerShell
# Requer: PostgreSQL client (pg_dump) instalado e no PATH.
# Uso:
#   $env:DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/postgres"
#   .scriptsackup-supabase.ps1
#
# NUNCA hardcode a senha/URL no arquivo. Use vari?vel de ambiente.

$ErrorActionPreference = "Stop"

if (-not $env:DATABASE_URL) {
  Write-Error "DATABASE_URL n?o definida. Ex.: $env:DATABASE_URL='postgresql://USER:PASSWORD@HOST:5432/postgres'"
  exit 1
}

$backupDir = Join-Path $PSScriptRoot "..\backups"
New-Item -ItemType Directory -Force -Path $backupDir | Out-Null

$stamp = Get-Date -Format "yyyy-MM-dd_HHmmss"
$file = Join-Path $backupDir "treina-plus_$stamp.dump"

Write-Host "Gerando backup em $file ..."
pg_dump "$env:DATABASE_URL" --format=custom --no-owner --no-privileges --file="$file"

if ($LASTEXITCODE -ne 0) {
  Write-Error "pg_dump falhou (c?digo $LASTEXITCODE)."
  exit $LASTEXITCODE
}

Write-Host "Backup conclu?do: $file"
Write-Host "Guarde uma c?pia em local seguro (ex.: Google Drive / PC)."
