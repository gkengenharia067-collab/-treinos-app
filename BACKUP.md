# Backup do banco (Supabase/Postgres)

Este projeto usa Supabase (Postgres). Os dados de usu?rios/treinos ficam no banco ? fa?a backup regular.

## 1) Backup manual pelo painel Supabase (mais simples)
1. Acesse o projeto no Supabase.
2. V? em **Database** ? **Backups** (ou **Database** ? **Backups/Schedules**, conforme o plano).
3. Baixe/gerencie os backups dispon?veis.

> **Plano Pro:** backups autom?ticos/point-in-time ficam dispon?veis conforme o plano do Supabase. No plano gratuito, fa?a backups manuais.

## 2) Backup manual via script (pg_dump)
Os scripts geram um arquivo `.dump` em `backups/` (pasta ignorada pelo Git).

### Pr?-requisito
- PostgreSQL client instalado (`pg_dump` no PATH).
- `DATABASE_URL` definida no ambiente (**nunca** hardcode a senha/URL nos arquivos).

Voc? encontra a connection string no Supabase: **Project Settings ? Database ? Connection string**.

### Windows (PowerShell)
```powershell
$env:DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/postgres"
.scriptsackup-supabase.ps1
```

### Linux/macOS/Git Bash
```bash
export DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/postgres"
./scripts/backup-supabase.sh
```

## Frequ?ncia recomendada
- **Semanal** (m?nimo).
- Antes de mudan?as grandes (migrations, importa??es, limpeza de dados).

## Onde guardar
- Google Drive (pasta restrita) **e/ou** PC local seguro.
- Mantenha pelo menos as ?ltimas 4 c?pias semanais.
- N?o commite `backups/` nem a `DATABASE_URL` no Git.

## Restaura??o (aten??o)
Restaura??o sobrescreve dados. Use `pg_restore` apenas com certeza do ambiente alvo:
```bash
pg_restore --clean --if-exists --no-owner --no-privileges --dbname="$DATABASE_URL" backups/ARQUIVO.dump
```
Teste a restaura??o em ambiente de staging quando poss?vel.
