-- ============================================================================
-- SUPABASE STORAGE — PORTFOLIO ABDOU LAHAD NIANG
-- Exécuter après rls.sql dans Supabase SQL Editor.
-- ============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('abdou-media', 'abdou-media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']),
  ('abdou-documents', 'abdou-documents', true, 10485760, array['application/pdf'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Lecture publique abdou storage" on storage.objects;
create policy "Lecture publique abdou storage"
  on storage.objects for select
  using (bucket_id in ('abdou-media', 'abdou-documents'));

drop policy if exists "Upload admin abdou storage" on storage.objects;
create policy "Upload admin abdou storage"
  on storage.objects for insert
  with check (bucket_id in ('abdou-media', 'abdou-documents') and public.is_admin());

drop policy if exists "Update admin abdou storage" on storage.objects;
create policy "Update admin abdou storage"
  on storage.objects for update
  using (bucket_id in ('abdou-media', 'abdou-documents') and public.is_admin())
  with check (bucket_id in ('abdou-media', 'abdou-documents') and public.is_admin());

drop policy if exists "Delete admin abdou storage" on storage.objects;
create policy "Delete admin abdou storage"
  on storage.objects for delete
  using (bucket_id in ('abdou-media', 'abdou-documents') and public.is_admin());
