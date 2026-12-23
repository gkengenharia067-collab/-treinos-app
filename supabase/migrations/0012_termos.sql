-- ============================================================
-- 0012 · Consentimento (Termos/Privacidade) - LGPD
--
-- Adiciona campos de aceite na tabela usuario.
-- RLS: políticas existentes em public.usuario já restringem
-- SELECT/INSERT/UPDATE ao próprio usuário (id = auth.uid()).
-- Nenhuma política nova necessária.
-- Idempotente.
-- ============================================================

alter table public.usuario
  add column if not exists termos_aceitos_em timestamptz,
  add column if not exists versao_termos text,
  add column if not exists privacidade_aceita_em timestamptz;

comment on column public.usuario.termos_aceitos_em is 'Data/hora do aceite dos Termos de Uso';
comment on column public.usuario.versao_termos is 'Versão dos termos aceitos (ex.: 1.0)';
comment on column public.usuario.privacidade_aceita_em is 'Data/hora do aceite da Política de Privacidade';

notify pgrst, 'reload schema';
