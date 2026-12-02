-- Lift Market 4.0 | Activar modo privado antes de cargar información.
-- Conserva los registros y archivos existentes. Ejecutar como administrador SQL.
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
 if (select count(*) from public.liftmarket_publishers) <> 1 then
  raise exception 'Revisar propietarios autorizados antes de activar modo privado.';
 end if;
end $$;
create or replace function public.liftmarket_is_publisher() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists(select 1 from public.liftmarket_publishers where owner_id=(select auth.uid())) $$;
revoke all on function public.liftmarket_is_publisher() from public, anon;
grant execute on function public.liftmarket_is_publisher() to authenticated;

-- Bloquear acceso a datos de negocio a cualquier otro usuario, incluso autenticado.
alter table public.liftmarket_workspaces enable row level security;
drop policy if exists "owner reads" on public.liftmarket_workspaces;
drop policy if exists "owner inserts" on public.liftmarket_workspaces;
drop policy if exists "owner updates" on public.liftmarket_workspaces;
drop policy if exists "private workspace guard" on public.liftmarket_workspaces;
create policy "owner reads" on public.liftmarket_workspaces for select to authenticated
using (owner_id=(select auth.uid()) and (select public.liftmarket_is_publisher()));
create policy "owner inserts" on public.liftmarket_workspaces for insert to authenticated
with check (owner_id=(select auth.uid()) and (select public.liftmarket_is_publisher()));
create policy "owner updates" on public.liftmarket_workspaces for update to authenticated
using (owner_id=(select auth.uid()) and (select public.liftmarket_is_publisher()))
with check (owner_id=(select auth.uid()) and (select public.liftmarket_is_publisher()));
create policy "private workspace guard" on public.liftmarket_workspaces as restrictive for all to authenticated
using (owner_id=(select auth.uid()) and (select public.liftmarket_is_publisher()))
with check (owner_id=(select auth.uid()) and (select public.liftmarket_is_publisher()));
revoke all on public.liftmarket_workspaces from public, anon;
grant select, insert, update on public.liftmarket_workspaces to authenticated;

-- Desactivar proyección y acceso público al catálogo si se instaló la versión 3.2.
drop trigger if exists liftmarket_catalog_sync on public.liftmarket_workspaces;
do $$
begin
 if to_regclass('public.liftmarket_catalog') is not null then
  execute 'revoke all on public.liftmarket_catalog from public, anon, authenticated';
  execute 'drop policy if exists "catalog read" on public.liftmarket_catalog';
 end if;
end $$;

-- Convertir el bucket anterior en privado; mantener las rutas existentes.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('liftmarket-media','liftmarket-media',false,5242880,array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict(id) do update set public=false, file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;
drop policy if exists "liftmarket media upload" on storage.objects;
drop policy if exists "liftmarket private read" on storage.objects;
drop policy if exists "liftmarket private guard" on storage.objects;
drop policy if exists "liftmarket anon guard" on storage.objects;
create policy "liftmarket private read" on storage.objects for select to authenticated
using(bucket_id='liftmarket-media' and (storage.foldername(name))[1]=(select auth.uid())::text and (select public.liftmarket_is_publisher()));
create policy "liftmarket media upload" on storage.objects for insert to authenticated
with check(bucket_id='liftmarket-media' and (storage.foldername(name))[1]=(select auth.uid())::text and (select public.liftmarket_is_publisher()));
create policy "liftmarket private guard" on storage.objects as restrictive for all to authenticated
using(bucket_id<>'liftmarket-media' or ((storage.foldername(name))[1]=(select auth.uid())::text and (select public.liftmarket_is_publisher())))
with check(bucket_id<>'liftmarket-media' or ((storage.foldername(name))[1]=(select auth.uid())::text and (select public.liftmarket_is_publisher())));
create policy "liftmarket anon guard" on storage.objects as restrictive for all to anon
using(bucket_id<>'liftmarket-media') with check(bucket_id<>'liftmarket-media');
commit;
