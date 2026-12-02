-- Opcional. Ejecutar después de private_v40.sql. No modifica payloads existentes.
begin;
create table if not exists public.liftmarket_revision_log (
 id bigint generated always as identity primary key,
 owner_id uuid not null references auth.users(id) on delete cascade,
 revision bigint not null,
 recorded_at timestamptz not null default now(),
 operation text not null check(operation in ('INSERT','UPDATE')),
 unique(owner_id,revision)
);
alter table public.liftmarket_revision_log enable row level security;
revoke all on public.liftmarket_revision_log from public, anon, authenticated;
grant select on public.liftmarket_revision_log to authenticated;
drop policy if exists "owner revision reads" on public.liftmarket_revision_log;
create policy "owner revision reads" on public.liftmarket_revision_log for select to authenticated
using (owner_id=(select auth.uid()) and (select public.liftmarket_is_publisher()));
create or replace function public.liftmarket_record_revision() returns trigger
language plpgsql security definer set search_path=''
as $$ begin
 insert into public.liftmarket_revision_log(owner_id,revision,operation)
 values(new.owner_id,new.revision,TG_OP) on conflict(owner_id,revision) do nothing;
 return new;
end $$;
revoke all on function public.liftmarket_record_revision() from public,anon,authenticated;
drop trigger if exists liftmarket_revision_audit on public.liftmarket_workspaces;
create trigger liftmarket_revision_audit after insert or update of revision on public.liftmarket_workspaces
for each row execute function public.liftmarket_record_revision();
commit;
