-- ============================================================================
-- POLITIQUES ROW LEVEL SECURITY (RLS) — PORTFOLIO ABDOU LAHAD NIANG
-- Exécuter après schema.sql dans Supabase SQL Editor.
-- ============================================================================

create table if not exists public.admin_autorise (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_autorise enable row level security;

-- Après création du compte dans Authentication -> Users, exécutez :
-- insert into public.admin_autorise (user_id) values ('VOTRE_UUID_ICI');

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_autorise a where a.user_id = auth.uid()
  );
$$;

alter table public.profil enable row level security;
alter table public.missions enable row level security;
alter table public.experiences enable row level security;
alter table public.formations enable row level security;
alter table public.competences enable row level security;
alter table public.messages enable row level security;

-- Profil
drop policy if exists "Lecture publique profil" on public.profil;
create policy "Lecture publique profil" on public.profil for select using (true);
drop policy if exists "Gestion admin profil" on public.profil;
create policy "Gestion admin profil" on public.profil for all using (public.is_admin()) with check (public.is_admin());

-- Missions
drop policy if exists "Lecture publique missions" on public.missions;
create policy "Lecture publique missions" on public.missions for select using (est_publie = true or public.is_admin());
drop policy if exists "Gestion admin missions" on public.missions;
create policy "Gestion admin missions" on public.missions for all using (public.is_admin()) with check (public.is_admin());

-- Expériences
drop policy if exists "Lecture publique experiences" on public.experiences;
create policy "Lecture publique experiences" on public.experiences for select using (est_publie = true or public.is_admin());
drop policy if exists "Gestion admin experiences" on public.experiences;
create policy "Gestion admin experiences" on public.experiences for all using (public.is_admin()) with check (public.is_admin());

-- Formations
drop policy if exists "Lecture publique formations" on public.formations;
create policy "Lecture publique formations" on public.formations for select using (est_publie = true or public.is_admin());
drop policy if exists "Gestion admin formations" on public.formations;
create policy "Gestion admin formations" on public.formations for all using (public.is_admin()) with check (public.is_admin());

-- Compétences
drop policy if exists "Lecture publique competences" on public.competences;
create policy "Lecture publique competences" on public.competences for select using (est_publie = true or public.is_admin());
drop policy if exists "Gestion admin competences" on public.competences;
create policy "Gestion admin competences" on public.competences for all using (public.is_admin()) with check (public.is_admin());

-- Messages
drop policy if exists "Envoi public messages" on public.messages;
create policy "Envoi public messages" on public.messages for insert
  with check (
    est_lu = false
    and char_length(trim(nom)) between 2 and 120
    and char_length(trim(email)) between 5 and 254
    and char_length(trim(objet)) between 2 and 200
    and char_length(trim(message)) between 10 and 5000
  );
drop policy if exists "Lecture admin messages" on public.messages;
create policy "Lecture admin messages" on public.messages for select using (public.is_admin());
drop policy if exists "Mise a jour admin messages" on public.messages;
create policy "Mise a jour admin messages" on public.messages for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Suppression admin messages" on public.messages;
create policy "Suppression admin messages" on public.messages for delete using (public.is_admin());
