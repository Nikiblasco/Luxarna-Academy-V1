-- Stage 6: module videos in Supabase Storage. Safe to run more than once.

-- A public bucket: anyone with the link can watch, so videos play without extra sign-in checks.
-- 50 MB per file (the free-plan limit). Only MP4/WebM videos and VTT captions are accepted.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('videos', 'videos', true, 52428800, array['video/mp4', 'video/webm', 'text/vtt'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Only admins can add, replace or remove videos.
drop policy if exists "Admins read videos" on storage.objects;
create policy "Admins read videos" on storage.objects
  for select to authenticated
  using (bucket_id = 'videos' and public.is_admin());

drop policy if exists "Admins upload videos" on storage.objects;
create policy "Admins upload videos" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'videos' and public.is_admin());

drop policy if exists "Admins replace videos" on storage.objects;
create policy "Admins replace videos" on storage.objects
  for update to authenticated
  using (bucket_id = 'videos' and public.is_admin())
  with check (bucket_id = 'videos' and public.is_admin());

drop policy if exists "Admins delete videos" on storage.objects;
create policy "Admins delete videos" on storage.objects
  for delete to authenticated
  using (bucket_id = 'videos' and public.is_admin());
