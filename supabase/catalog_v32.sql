-- Lift Market 3.2: ejecutar después de workspace.sql.
-- No elimina ni reemplaza los respaldos existentes.
begin;
create table if not exists public.liftmarket_publishers (
 owner_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.liftmarket_publishers enable row level security;
revoke all on public.liftmarket_publishers from public, anon, authenticated;
do $$
begin
 if not exists(select 1 from public.liftmarket_publishers) then
  if (select count(*) from public.liftmarket_workspaces) <> 1 then
   raise exception 'Se requiere exactamente un respaldo existente para identificar al propietario.';
  end if;
  insert into public.liftmarket_publishers(owner_id) select owner_id from public.liftmarket_workspaces;
 end if;
end $$;
create or replace function public.liftmarket_is_publisher() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists(select 1 from public.liftmarket_publishers where owner_id=(select auth.uid())) $$;
revoke all on function public.liftmarket_is_publisher() from public;
grant execute on function public.liftmarket_is_publisher() to authenticated;
create table if not exists public.liftmarket_catalog (
 id integer primary key check(id=1),
 products jsonb not null default '[]'::jsonb,
 updated_at timestamptz not null default now()
);
alter table public.liftmarket_catalog enable row level security;
revoke all on public.liftmarket_catalog from public, anon, authenticated;
grant select on public.liftmarket_catalog to anon, authenticated;
drop policy if exists "catalog read" on public.liftmarket_catalog;
create policy "catalog read" on public.liftmarket_catalog for select to anon, authenticated using(true);
create or replace function public.liftmarket_project_products(payload jsonb) returns jsonb
language sql immutable set search_path = ''
as $$
 select coalesce(jsonb_agg(jsonb_strip_nulls(jsonb_build_object(
 'sku',p->'sku','name',p->'name','category',p->'category','brand',p->'brand',
 'stock',p->'stock','price',p->'price','art',p->'art','description',p->'description',
 'spec',p->'spec','compatibility',p->'compatibility','photos',p->'photos','sheet',p->'sheet'
 ))),'[]'::jsonb)
 from jsonb_array_elements(coalesce(payload->'products','[]'::jsonb)) p
 where coalesce(p->>'published','true') <> 'false'
$$;
revoke all on function public.liftmarket_project_products(jsonb) from public;
create or replace function public.liftmarket_refresh_catalog() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
 if exists(select 1 from public.liftmarket_publishers where owner_id=new.owner_id) then
  insert into public.liftmarket_catalog(id,products,updated_at)
  values(1,public.liftmarket_project_products(new.payload),now())
  on conflict(id) do update set products=excluded.products,updated_at=excluded.updated_at;
 end if;
 return new;
end $$;
revoke all on function public.liftmarket_refresh_catalog() from public;
drop trigger if exists liftmarket_catalog_sync on public.liftmarket_workspaces;
create trigger liftmarket_catalog_sync after insert or update of payload on public.liftmarket_workspaces
for each row execute function public.liftmarket_refresh_catalog();
insert into public.liftmarket_catalog(id,products,updated_at)
select 1,public.liftmarket_project_products(w.payload),now()
from public.liftmarket_workspaces w join public.liftmarket_publishers p using(owner_id)
on conflict(id) do update set products=excluded.products,updated_at=excluded.updated_at;
-- Public files only: images and technical sheets, never client documents.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('liftmarket-media','liftmarket-media',true,5242880,array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict(id) do nothing;
drop policy if exists "liftmarket media upload" on storage.objects;
create policy "liftmarket media upload" on storage.objects for insert to authenticated
with check(bucket_id='liftmarket-media' and (storage.foldername(name))[1]=(select auth.uid())::text and (select public.liftmarket_is_publisher()));
commit;
