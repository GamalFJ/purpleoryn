-- D30, second step: run ONLY after the new site is deployed and verified.
-- Older deployed code reads these tables with the public key; the new code does
-- not. The data stays; the admin still reads it through its own policies.
drop policy if exists "tiers public read" on public.tiers;
drop policy if exists "addons public read published" on public.addons;
revoke select on public.tiers from anon;
revoke select on public.addons from anon;
