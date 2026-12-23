-- CROWNEDIA - Security hardening for 0001_initial_schema.sql
-- Safe to run more than once.

-- 1. is_admin(): SECURITY DEFINER functions need a fixed search_path, otherwise a caller
--    could put a schema with a look-alike "profiles" table ahead of public and spoof the check.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'editor')
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- 2. Public enquiries: anonymous visitors may only submit a new enquiry with the form's
--    fields. Previously "with check (true)" let them also set status, internal_notes and
--    timestamps (e.g. insert a row already marked "Converted" with fake staff notes).
drop policy if exists "Public can submit enquiries" on public.enquiries;
create policy "Public can submit enquiries" on public.enquiries
  for insert to anon, authenticated
  with check (status = 'New' and internal_notes is null);

revoke insert on public.enquiries from anon, authenticated;
grant insert (
  full_name, company_name, phone, email, service_names, preferred_locations,
  start_date, duration, budget, requirements, status
) on public.enquiries to anon, authenticated;

-- 3. Size limits so the public form can't be used to store huge payloads.
--    Matches lib/validations/enquiry.ts.
alter table public.enquiries drop constraint if exists enquiries_field_lengths;
alter table public.enquiries add constraint enquiries_field_lengths check (
  char_length(full_name) between 2 and 120
  and char_length(company_name) between 2 and 160
  and char_length(phone) between 8 and 20
  and char_length(email) <= 254
  and (duration is null or char_length(duration) <= 40)
  and (budget is null or char_length(budget) <= 60)
  and (requirements is null or char_length(requirements) <= 2000)
  -- Arrays: bounded count, string elements only, bounded element length
  -- (matches lib/validations/enquiry.ts), and a bounded total size.
  and jsonb_typeof(service_names) = 'array' and jsonb_array_length(service_names) <= 20
  and octet_length(service_names::text) <= 8192
  and not jsonb_path_exists(service_names, '$[*] ? (@.type() != "string")')
  and not jsonb_path_exists(service_names, '$[*] ? (@ like_regex "^.{81}" flag "s")')
  and jsonb_typeof(preferred_locations) = 'array' and jsonb_array_length(preferred_locations) <= 30
  and octet_length(preferred_locations::text) <= 16384
  and not jsonb_path_exists(preferred_locations, '$[*] ? (@.type() != "string")')
  and not jsonb_path_exists(preferred_locations, '$[*] ? (@ like_regex "^.{121}" flag "s")')
) not valid;  -- not valid: existing rows (if any) are not re-checked; new rows are.

-- 4. Profiles: RLS is on with no policies, so nobody can read or change roles through the API
--    (is_admin() reads it as definer). Let signed-in staff read only their own profile,
--    and keep role changes out of the API entirely.
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile" on public.profiles
  for select to authenticated using (id = auth.uid());
