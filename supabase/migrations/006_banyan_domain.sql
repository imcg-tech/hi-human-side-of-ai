-- Switch the sign-up gate from @fluidogroup.com to @banyansoftware.com.
-- Replaces the function from 004/005 in place (same name, same trigger), so it
-- is safe to run whether or not those were executed before.
--
-- Run once in the Supabase SQL Editor (Dashboard -> SQL Editor -> New query).
-- To invite further guests outside the domain, add their lowercased address to
-- the IN (...) list here AND to ALLOWED_GUEST_EMAILS in src/lib/auth.tsx.
--
-- NOTE: existing accounts are NOT affected. This trigger only guards the
-- creation of new ones. See the companion query at the bottom to review who
-- already has an account.

create or replace function public.enforce_company_email_domain()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.email is null
     or (
       lower(new.email) not like '%@banyansoftware.com'
       and lower(new.email) not in ('isabel.gordalla@hotmail.de', 'julian.l.oppelt@gmail.com')
     ) then
    raise exception 'Sign-up is restricted to @banyansoftware.com email addresses.'
      using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

drop trigger if exists enforce_company_email_domain on auth.users;

create trigger enforce_company_email_domain
  before insert on auth.users
  for each row
  execute function public.enforce_company_email_domain();

-- Optional: see which accounts already exist (old @fluidogroup.com ones keep
-- working until you delete them under Authentication -> Users).
-- select email, created_at from auth.users order by created_at;
