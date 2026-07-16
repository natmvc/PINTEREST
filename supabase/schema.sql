-- Esquema atual. Execute a migração em supabase/migrations/20260716190000_core_catalogs.sql.
create extension if not exists "pgcrypto";

do $$ begin
  create type public.status_cadastro as enum ('ativo', 'inativo');
exception when duplicate_object then null;
end $$;

create table if not exists public.produtos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  nome text not null check (length(trim(nome)) > 0),
  categoria text not null check (length(trim(categoria)) > 0),
  descricao text not null check (length(trim(descricao)) > 0),
  conteudo_incluido text,
  formato text not null check (length(trim(formato)) > 0),
  quantidade_paginas integer check (quantidade_paginas is null or quantidade_paginas >= 0),
  versoes text,
  informacoes_obrigatorias text,
  informacoes_proibidas text,
  link_produto text,
  status public.status_cadastro not null default 'ativo',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.publicos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  nome text not null check (length(trim(nome)) > 0),
  descricao text not null check (length(trim(descricao)) > 0),
  necessidade_principal text not null check (length(trim(necessidade_principal)) > 0),
  contexto_de_uso text,
  linguagem_recomendada text,
  argumentos_relevantes text,
  termos_evitar text,
  status public.status_cadastro not null default 'ativo',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.angulos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  nome text not null check (length(trim(nome)) > 0),
  descricao text not null check (length(trim(descricao)) > 0),
  beneficio_central text not null check (length(trim(beneficio_central)) > 0),
  exemplos_abordagem text,
  status public.status_cadastro not null default 'ativo',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.palavras_chave (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  palavra text not null check (length(trim(palavra)) > 0),
  categoria text,
  intencao_busca text,
  prioridade smallint not null default 3 check (prioridade between 1 and 5),
  quantidade_utilizacoes integer not null default 0 check (quantidade_utilizacoes >= 0),
  status public.status_cadastro not null default 'ativo',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, palavra)
);

create or replace function public.set_updated_at()
returns trigger language plpgsql security invoker set search_path = public as $$
begin new.updated_at = now(); return new; end;
$$;

drop trigger if exists produtos_updated_at on public.produtos;
create trigger produtos_updated_at before update on public.produtos for each row execute function public.set_updated_at();
drop trigger if exists publicos_updated_at on public.publicos;
create trigger publicos_updated_at before update on public.publicos for each row execute function public.set_updated_at();
drop trigger if exists angulos_updated_at on public.angulos;
create trigger angulos_updated_at before update on public.angulos for each row execute function public.set_updated_at();
drop trigger if exists palavras_chave_updated_at on public.palavras_chave;
create trigger palavras_chave_updated_at before update on public.palavras_chave for each row execute function public.set_updated_at();

create index if not exists produtos_user_status_idx on public.produtos(user_id, status);
create index if not exists publicos_user_status_idx on public.publicos(user_id, status);
create index if not exists angulos_user_status_idx on public.angulos(user_id, status);
create index if not exists palavras_chave_user_status_idx on public.palavras_chave(user_id, status);

alter table public.produtos enable row level security;
alter table public.publicos enable row level security;
alter table public.angulos enable row level security;
alter table public.palavras_chave enable row level security;

do $$ declare table_name text;
begin
  foreach table_name in array array['produtos','publicos','angulos','palavras_chave'] loop
    execute format('drop policy if exists "user_select" on public.%I', table_name);
    execute format('drop policy if exists "user_insert" on public.%I', table_name);
    execute format('drop policy if exists "user_update" on public.%I', table_name);
    execute format('drop policy if exists "user_delete" on public.%I', table_name);
    execute format('create policy "user_select" on public.%I for select to authenticated using (auth.uid() = user_id)', table_name);
    execute format('create policy "user_insert" on public.%I for insert to authenticated with check (auth.uid() = user_id)', table_name);
    execute format('create policy "user_update" on public.%I for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id)', table_name);
    execute format('create policy "user_delete" on public.%I for delete to authenticated using (auth.uid() = user_id)', table_name);
  end loop;
end $$;

grant usage on schema public to authenticated;
grant select, insert, update, delete on public.produtos, public.publicos, public.angulos, public.palavras_chave to authenticated;
