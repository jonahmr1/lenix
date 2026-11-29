begin;

create table public.portfolio (
  id smallint primary key default 1 check (id = 1),
  name text not null,
  role text not null,
  headline text not null,
  availability text not null,
  bio text not null,
  ambition text not null,
  interests text[] not null,
  started_year integer not null,
  projects jsonb not null check (jsonb_typeof(projects) = 'array')
);

alter table public.portfolio enable row level security;
revoke all on public.portfolio from anon, authenticated;
grant select on public.portfolio to anon, authenticated;
grant all on public.portfolio to service_role;
create policy "Public portfolio" on public.portfolio
  for select to anon, authenticated using (true);

insert into public.portfolio (
  name, role, headline, availability, bio, ambition, interests, started_year, projects
) values (
  'Lenix',
  'Software & AI engineer',
  'I enjoy building things that don’t exist yet.',
  'Open to job opportunities and freelance projects',
  'Gaming got me into coding. I’m a self-taught FiveM developer working across most aspects of server development.',
  'I want to create something original that makes a lasting contribution.',
  array['Bicycles', 'Swimming', 'Skiing', 'Piano', 'Tennis'],
  2023,
  '[{"name":"Tonelix","description":"A YouTube music player that helps sort your library and gives your favorites more play.","href":"/tone"}]'::jsonb
);

commit;
