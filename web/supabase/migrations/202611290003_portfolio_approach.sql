begin;

alter table public.portfolio
  add column approach jsonb check (jsonb_typeof(approach) = 'array');

update public.portfolio
set approach = '[
  {
    "name": "Focus",
    "headline": "Fewer, but better.",
    "description": "I choose quality over quantity."
  },
  {
    "name": "Philosophy",
    "headline": "Solve a specific need.",
    "description": "Niche solutions, clean code, and clear documentation."
  },
  {
    "name": "Purpose",
    "headline": "Build for trust.",
    "description": "Reliability and performance first. Privacy and security by design."
  }
]'::jsonb
where id = 1;

alter table public.portfolio
  alter column approach set not null,
  drop column started_year;

commit;
