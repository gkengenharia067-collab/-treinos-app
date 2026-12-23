-- ============================================================
-- 0014 ? Apagar minha conta (LGPD - exclus?o)
-- Idempotente.
-- ============================================================

create or replace function public.apagar_minha_conta()
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then
    raise exception 'N?o autenticado';
  end if;

  -- Ordem respeita FKs. Dados do pr?prio usu?rio apenas.
  delete from public.execucao where usuario_id = v_uid;
  delete from public.medida where usuario_id = v_uid;
  delete from public.dobra_cutanea where usuario_id = v_uid;

  delete from public.sessao_exercicio se
  using public.sessao_treino st, public.treino t
  where se.sessao_id = st.id and st.treino_id = t.id and t.usuario_id = v_uid;

  delete from public.sessao_treino st
  using public.treino t
  where st.treino_id = t.id and t.usuario_id = v_uid;

  delete from public.treino where usuario_id = v_uid;
  delete from public.preferencia_treino where usuario_id = v_uid;
  delete from public.exercicio_sugestao where usuario_id = v_uid;

  -- Por fim remove o perfil p?blico (a conta Auth permanece; ver limita??o no app/README).
  delete from public.usuario where id = v_uid;
end;
$$;

revoke all on function public.apagar_minha_conta() from public;
grant execute on function public.apagar_minha_conta() to authenticated;

notify pgrst, 'reload schema';
