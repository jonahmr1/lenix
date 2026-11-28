begin;
create table public.tone_history (
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('search', 'track')),
  key text not null,
  value jsonb not null,
  occurred_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '1 month'),
  primary key (user_id, kind, key)
);
create index tone_history_expiry on public.tone_history (expires_at);
alter table public.tone_history enable row level security;
create policy "Read own history" on public.tone_history for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "Insert own history" on public.tone_history for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "Update own history" on public.tone_history for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create extension if not exists pg_cron;
select cron.schedule('expire-tone-history', '0 * * * *',
  $$delete from public.tone_history where expires_at <= now()$$);

commit;
