begin;

update public.portfolio set role = 'AI engineer' where id = 1;

update public.portfolio
set projects = jsonb_set(
  projects,
  '{0,description}',
  to_jsonb('A music app with AI that sorts tracks into playlists—or creates one when nothing fits.'::text)
)
where id = 1 and projects -> 0 ->> 'href' = '/tone';

commit;
