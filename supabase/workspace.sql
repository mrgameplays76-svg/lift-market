-- Ejecutar una vez en SQL Editor de un proyecto Supabase propio.
create table if not exists public.liftmarket_workspaces (
 owner_id uuid primary key references auth.users(id) on delete cascade default auth.uid(),
 payload jsonb not null check (jsonb_typeof(payload) = 'object'),
 revision bigint not null default 1,
 updated_at timestamptz not null default now()
);
alter table public.liftmarket_workspaces enable row level security;
revoke all on public.liftmarket_workspaces from anon;
grant select, insert, update on public.liftmarket_workspaces to authenticated;
create policy "owner reads" on public.liftmarket_workspaces for select to authenticated using (owner_id = (select auth.uid()));
create policy "owner inserts" on public.liftmarket_workspaces for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "owner updates" on public.liftmarket_workspaces for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
