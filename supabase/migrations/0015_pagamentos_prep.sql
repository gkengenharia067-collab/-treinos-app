-- ============================================================
-- 0015 ? Prepara??o para pagamentos/assinaturas (sem gateway)
-- (Nome solicitado no prompt: 0014_pagamentos_prep.sql; usado 0015
--  porque 0014 j? existe para exclus?o de conta.)
-- Idempotente.
-- ============================================================

-- Campos j? existem (plano desde 0001, role desde 0013). Garantia idempotente:
alter table public.usuario
  add column if not exists plano text not null default 'pago';

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'usuario_plano_check') then
    alter table public.usuario
      add constraint usuario_plano_check check (plano in ('basico', 'premium', 'pago'));
  end if;
end $$;

-- Tabela de assinatura (prepara??o; sem integra??o nesta fase)
create table if not exists public.assinatura (
  id uuid primary key default uuid_generate_v4(),
  usuario_id uuid not null references public.usuario (id) on delete cascade,
  status text not null default 'inativa' check (status in ('inativa', 'ativa', 'cancelada', 'pendente', 'trial')),
  plano text not null default 'free' check (plano in ('free', 'premium')),
  provedor text,
  provedor_ref text,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create index if not exists idx_assinatura_usuario on public.assinatura (usuario_id, criado_em desc);

alter table public.assinatura enable row level security;

-- RLS: usu?rio s? l? as pr?prias assinaturas. Escrita reservada ao backend/service role (futuro webhook).
drop policy if exists "assinatura_select_own" on public.assinatura;
create policy "assinatura_select_own" on public.assinatura
  for select to authenticated
  using (usuario_id = auth.uid());

grant select on public.assinatura to authenticated;

notify pgrst, 'reload schema';
