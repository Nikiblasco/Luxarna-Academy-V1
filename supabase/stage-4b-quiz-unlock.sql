-- Stage 4b: admins can unlock a locked-out quiz, and the database enforces the 3-try limit.
-- Safe to run more than once.

-- 1. Unlocks. An unlock lists the attempts it cleared: they stay on record but no longer count.
create table if not exists public.quiz_resets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  module_id text not null,
  cleared_attempt_ids text[] not null,
  reset_by uuid references public.profiles(id),
  reset_at timestamptz not null default now()
);

alter table public.quiz_resets enable row level security;

drop policy if exists "Read own unlocks, admins read all" on public.quiz_resets;
create policy "Read own unlocks, admins read all" on public.quiz_resets
  for select to authenticated
  using (user_id = auth.uid() or public.is_admin());
-- No insert, update or delete policies: unlocks are only made by admin_reset_quiz below.

-- 2. Is this attempt one an admin has cleared?
create or replace function public.attempt_cleared(p_user uuid, p_module text, p_attempt text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.quiz_resets r
    where r.user_id = p_user and r.module_id = p_module and p_attempt = any (r.cleared_attempt_ids)
  );
$$;

revoke execute on function public.attempt_cleared(uuid, text, text) from public, anon;

-- 3. Unlock a quiz (admins only).
create or replace function public.admin_reset_quiz(p_user uuid, p_module text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_ids text[];
begin
  if not public.is_admin() then
    raise exception 'NOT_ADMIN';
  end if;

  if exists (
    select 1 from public.quiz_attempts
    where user_id = p_user and module_id = p_module and passed
  ) then
    raise exception 'ALREADY_PASSED';
  end if;

  select coalesce(array_agg(a.id::text), '{}') into v_ids
  from public.quiz_attempts a
  where a.user_id = p_user and a.module_id = p_module
    and not public.attempt_cleared(a.user_id, a.module_id, a.id::text);

  if coalesce(array_length(v_ids, 1), 0) = 0 then
    raise exception 'NOTHING_TO_UNLOCK';
  end if;

  insert into public.quiz_resets (user_id, module_id, cleared_attempt_ids, reset_by)
  values (p_user, p_module, v_ids, auth.uid());
end;
$$;

revoke execute on function public.admin_reset_quiz(uuid, text) from public, anon;
grant execute on function public.admin_reset_quiz(uuid, text) to authenticated;

-- 4. The 3-try limit, enforced by the database.
-- An attempt over the limit is quietly not saved (no error), so a phone's sync never gets stuck.
-- Re-uploads of an attempt already saved are skipped the same way.
create or replace function public.limit_quiz_attempts()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if exists (select 1 from public.quiz_attempts where id = new.id) then
    return null;
  end if;

  if (
    select count(*) from public.quiz_attempts a
    where a.user_id = new.user_id and a.module_id = new.module_id
      and not public.attempt_cleared(a.user_id, a.module_id, a.id::text)
  ) >= 3 then
    return null;
  end if;

  return new;
end;
$$;

drop trigger if exists limit_quiz_attempts on public.quiz_attempts;
create trigger limit_quiz_attempts
  before insert on public.quiz_attempts
  for each row execute function public.limit_quiz_attempts();

-- 5. Staff page data: tries now count only attempts since the last unlock, and unlocks are listed.
create or replace function public.admin_staff_progress()
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'NOT_ADMIN';
  end if;

  return jsonb_build_object(
    'profiles', coalesce((
      select jsonb_agg(to_jsonb(p) order by p.full_name)
      from (select id, full_name, email, role, luxarna_id from public.profiles) p
    ), '[]'::jsonb),
    'quizzes', coalesce((
      select jsonb_agg(to_jsonb(q))
      from (
        select a.user_id, a.module_id,
               (count(*) filter (where not a.cleared))::int as tries,
               bool_or(a.passed)   as passed,
               max(a.attempted_at) as last_at
        from (
          select qa.*, public.attempt_cleared(qa.user_id, qa.module_id, qa.id::text) as cleared
          from public.quiz_attempts qa
        ) a
        group by a.user_id, a.module_id
      ) q
    ), '[]'::jsonb),
    'completions', coalesce((
      select jsonb_agg(to_jsonb(c))
      from (select user_id, module_id from public.module_completions) c
    ), '[]'::jsonb),
    'resets', coalesce((
      select jsonb_agg(to_jsonb(r))
      from (select distinct user_id, module_id from public.quiz_resets) r
    ), '[]'::jsonb)
  );
end;
$$;

revoke execute on function public.admin_staff_progress() from public, anon;
grant execute on function public.admin_staff_progress() to authenticated;
