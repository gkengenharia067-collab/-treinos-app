-- ============================================================
-- 0013 ? Roles, admin e sugest?es de exerc?cios
-- Idempotente.
-- ============================================================

-- 1) Role no usu?rio
alter table public.usuario
  add column if not exists role text not null default 'free';

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'usuario_role_check'
  ) then
    alter table public.usuario
      add constraint usuario_role_check check (role in ('admin', 'personal', 'premium', 'free'));
  end if;
end $$;

comment on column public.usuario.role is 'Papel do usu?rio: admin, personal, premium, free';

-- 2) Fun??o helper (SECURITY DEFINER para n?o recursar RLS)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.usuario u
    where u.id = auth.uid() and u.role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- 3) Bloqueia usu?rio n?o-admin de alterar a pr?pria role
create or replace function public.proteger_role_usuario()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role then
    if not public.is_admin() then
      raise exception 'Apenas admin pode alterar role';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_proteger_role_usuario on public.usuario;
create trigger trg_proteger_role_usuario
  before update on public.usuario
  for each row execute procedure public.proteger_role_usuario();

-- 4) Pol?ticas admin para usuario (listar/atualizar qualquer usu?rio)
drop policy if exists "usuario_select_admin" on public.usuario;
create policy "usuario_select_admin" on public.usuario
  for select to authenticated using (public.is_admin());

drop policy if exists "usuario_update_admin" on public.usuario;
create policy "usuario_update_admin" on public.usuario
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- 5) Tabela de sugest?es de exerc?cios
create table if not exists public.exercicio_sugestao (
  id uuid primary key default uuid_generate_v4(),
  usuario_id uuid not null references public.usuario (id) on delete cascade,
  nome text not null,
  grupo_muscular text not null,
  equipamentos text[] not null default '{}',
  descricao text,
  status text not null default 'pendente' check (status in ('pendente', 'aprovado', 'rejeitado')),
  criado_em timestamptz not null default now(),
  revisado_por uuid references public.usuario (id),
  revisado_em timestamptz
);

create index if not exists idx_exercicio_sugestao_usuario on public.exercicio_sugestao (usuario_id, criado_em desc);
create index if not exists idx_exercicio_sugestao_status on public.exercicio_sugestao (status, criado_em desc);

alter table public.exercicio_sugestao enable row level security;

drop policy if exists "sugestao_insert_own" on public.exercicio_sugestao;
create policy "sugestao_insert_own" on public.exercicio_sugestao
  for insert to authenticated
  with check (usuario_id = auth.uid());

drop policy if exists "sugestao_select_own" on public.exercicio_sugestao;
create policy "sugestao_select_own" on public.exercicio_sugestao
  for select to authenticated
  using (usuario_id = auth.uid());

drop policy if exists "sugestao_select_admin" on public.exercicio_sugestao;
create policy "sugestao_select_admin" on public.exercicio_sugestao
  for select to authenticated
  using (public.is_admin());

drop policy if exists "sugestao_update_admin" on public.exercicio_sugestao;
create policy "sugestao_update_admin" on public.exercicio_sugestao
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

grant select, insert on public.exercicio_sugestao to authenticated;
grant update on public.exercicio_sugestao to authenticated;

-- 6) Exerc?cio: SELECT permanece p?blico/autenticado; escrita s? admin
-- (pol?ticas de SELECT j? existem em 0001; n?o recriar)
drop policy if exists "exercicio_insert_admin" on public.exercicio;
create policy "exercicio_insert_admin" on public.exercicio
  for insert to authenticated
  with check (public.is_admin());

drop policy if exists "exercicio_update_admin" on public.exercicio;
create policy "exercicio_update_admin" on public.exercicio
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "exercicio_delete_admin" on public.exercicio;
create policy "exercicio_delete_admin" on public.exercicio
  for delete to authenticated
  using (public.is_admin());

grant insert, update, delete on public.exercicio to authenticated;

-- 7) RPC: aprovar sugest?o (admin) -> insere em exercicio e marca aprovada
create or replace function public.aprovar_sugestao(p_sugestao_id uuid)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  v_sug public.exercicio_sugestao%rowtype;
  v_novo_id bigint;
begin
  if not public.is_admin() then
    raise exception 'Apenas admin pode aprovar sugest?es';
  end if;

  select * into v_sug
  from public.exercicio_sugestao
  where id = p_sugestao_id
  for update;

  if not found then
    raise exception 'Sugest?o n?o encontrada';
  end if;
  if v_sug.status <> 'pendente' then
    raise exception 'Sugest?o j? revisada';
  end if;

  select coalesce(max(id), 0) + 1 into v_novo_id from public.exercicio;

  insert into public.exercicio (id, nome, grupo_muscular, tipo, equipamentos)
  values (v_novo_id, v_sug.nome, v_sug.grupo_muscular, 'forca', coalesce(v_sug.equipamentos, '{}'));

  update public.exercicio_sugestao
  set status = 'aprovado',
      revisado_por = auth.uid(),
      revisado_em = now()
  where id = p_sugestao_id;

  return v_novo_id;
end;
$$;

revoke all on function public.aprovar_sugestao(uuid) from public;
grant execute on function public.aprovar_sugestao(uuid) to authenticated;

-- 8) RPCs admin para gest?o de usu?rios (evita depender de policy direta no client)
create or replace function public.admin_listar_usuarios()
returns table (
  id uuid,
  nome text,
  email text,
  role text,
  plano text,
  criado_em timestamptz
)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'Apenas admin';
  end if;
  return query
  select u.id, u.nome, u.email, u.role, u.plano, u.criado_em
  from public.usuario u
  order by u.criado_em desc;
end;
$$;

revoke all on function public.admin_listar_usuarios() from public;
grant execute on function public.admin_listar_usuarios() to authenticated;

create or replace function public.admin_definir_role(p_user_id uuid, p_role text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'Apenas admin pode alterar role';
  end if;
  if p_role not in ('admin', 'personal', 'premium', 'free') then
    raise exception 'Role inv?lida';
  end if;
  update public.usuario set role = p_role where id = p_user_id;
  if not found then
    raise exception 'Usu?rio n?o encontrado';
  end if;
end;
$$;

revoke all on function public.admin_definir_role(uuid, text) from public;
grant execute on function public.admin_definir_role(uuid, text) to authenticated;

notify pgrst, 'reload schema';
