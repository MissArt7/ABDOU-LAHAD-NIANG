-- ============================================================================
-- SCHÉMA SUPABASE — PORTFOLIO ABDOU LAHAD NIANG (ÉLECTROMÉCANICIEN)
-- Exécuter ce script en premier dans Supabase SQL Editor.
-- ============================================================================

create extension if not exists "pgcrypto";

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Profil (enregistrement unique)
create table if not exists public.profil (
  id uuid primary key default gen_random_uuid(),
  singleton_key boolean not null default true unique check (singleton_key = true),
  nom text not null default 'Abdou Lahad Niang',
  titre text not null default 'Électromécanicien',
  specialite text not null default 'Conception mécanique CAO-DAO · Maintenance industrielle · Suivi de projets',
  bio text not null,
  telephone text not null default '+221 77 758 39 76',
  email text not null default 'niangabdoulahad499@gmail.com',
  localisation text not null default 'HLM Rufisque, Sénégal',
  photo_url text,
  cv_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_profil_updated_at on public.profil;
create trigger trg_profil_updated_at before update on public.profil
  for each row execute function public.set_updated_at();

-- 2. Missions & Projets industriels
create table if not exists public.missions (
  id uuid primary key default gen_random_uuid(),
  code text not null default '01',
  titre text not null,
  organisation text not null,
  periode text not null,
  categorie text not null,
  role text not null,
  resume text not null,
  livrables text[] not null default '{}',
  outils text[] not null default '{}',
  ordre integer not null default 0,
  est_publie boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_missions_updated_at on public.missions;
create trigger trg_missions_updated_at before update on public.missions
  for each row execute function public.set_updated_at();

-- 3. Expériences professionnelles
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  periode text not null,
  poste text not null,
  organisation text not null,
  sigle text not null default 'IND',
  missions text[] not null default '{}',
  ordre integer not null default 0,
  est_publie boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_experiences_updated_at on public.experiences;
create trigger trg_experiences_updated_at before update on public.experiences
  for each row execute function public.set_updated_at();

-- 4. Formations & Certifications
create table if not exists public.formations (
  id uuid primary key default gen_random_uuid(),
  periode text not null,
  diplome text not null,
  etablissement text not null,
  details text,
  ordre integer not null default 0,
  est_publie boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_formations_updated_at on public.formations;
create trigger trg_formations_updated_at before update on public.formations
  for each row execute function public.set_updated_at();

-- 5. Compétences techniques
create table if not exists public.competences (
  id uuid primary key default gen_random_uuid(),
  nom text not null,
  categorie text not null,
  ordre integer not null default 0,
  est_publie boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_competences_updated_at on public.competences;
create trigger trg_competences_updated_at before update on public.competences
  for each row execute function public.set_updated_at();

-- 6. Messages reçus via le formulaire public
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  nom text not null check (char_length(trim(nom)) between 2 and 120),
  email text not null check (char_length(trim(email)) between 5 and 254),
  objet text not null check (char_length(trim(objet)) between 2 and 200),
  message text not null check (char_length(trim(message)) between 10 and 5000),
  est_lu boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_messages_updated_at on public.messages;
create trigger trg_messages_updated_at before update on public.messages
  for each row execute function public.set_updated_at();

-- ============================================================================
-- Données initiales exactes issues du CV d'Abdou Lahad Niang
-- ============================================================================
insert into public.profil (singleton_key, nom, titre, specialite, bio, telephone, email, localisation)
values (
  true,
  'Abdou Lahad Niang',
  'Électromécanicien',
  'Conception mécanique CAO-DAO · Maintenance industrielle · Suivi de projets',
  'Professionnel de formation en génie mécanique et systèmes automatisés, disposant d''une expérience en conception mécanique, maintenance industrielle et suivi de projets. Je souhaite mettre mes compétences au service de projets industriels ambitieux et contribuer à l''amélioration des performances et de la fiabilité des installations.',
  '+221 77 758 39 76',
  'niangabdoulahad499@gmail.com',
  'HLM Rufisque, Sénégal'
)
on conflict (singleton_key) do nothing;
