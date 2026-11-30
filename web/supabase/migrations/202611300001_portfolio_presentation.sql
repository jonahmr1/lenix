begin;

update public.portfolio
set bio = 'Gaming got me into coding. I’m a self-taught developer who started with FiveM servers and now builds AI-powered products, including Tonelix.'
where id = 1;

update public.journey
set description = 'Launched a store for original FiveM scripts and a community where developers learn from each other.',
  achievements = array['Served 20+ clients and built a community of 500+ members.', 'Published reusable FiveM utilities in the @trippler/tr_lib package.', 'Built @trippler/tr_kit to share common utilities across FiveM projects.', 'Contributed custom shaders to fivem-glsl to address rendering and blur limitations.', 'Automated server deployment, SQL setup, and script installation with YAML-based workflows.']::text[]
where id = 1;

update public.journey
set description = 'Built SDKs, compatibility tools, and developer utilities that reduce repetitive setup.',
  achievements = array['Connected .NET and TypeScript in an SDK for in-game development.', 'Built object-oriented Lua modules and a CLI for managing a lua_modules directory.', 'Created a compatibility layer so scripts built for different frameworks can work together.', 'Built a Rust interface for working with AI models.', 'Built a Discord bot with private AI workspaces, per-channel conversation history, and access limited to approved servers.', 'Created a guided ESLint and Prettier setup tool that explains the available rules.']::text[]
where id = 3;

update public.journey
set description = 'Joined Project Sloth’s development team and contributed to its open-source FiveM tools.'
where id = 4;

update public.journey
set title = 'QBox Banking Refactor',
  description = 'Adapted a banking system for QBox, rewriting its core logic so developers and server owners could use it with their framework.'
where id = 5;

update public.journey
set description = 'Built a cross-platform lifestyle app with AI chat, multiple languages, themes, and configurable AI settings.'
where id = 6;

update public.journey
set description = 'Built invoicing, reporting, and user management for educational institutes, with desktop apps for macOS, Windows, and Linux alongside a web interface.'
where id = 7;

update public.journey
set title = 'Sysenix: AI Mac Assistant',
  description = 'Built an AI system agent that carries out tasks on the user’s Mac.'
where id = 8;

update public.journey
set description = 'Built Tonelix, a music app that uses AI to sort tracks into playlists or create a new playlist when nothing fits.'
where id = 9;

update public.journey
set description = 'Built a cross-platform AI assistant focused on specific domains and tasks.'
where id = 10;

update public.journey
set description = 'Planned a custom FiveM multiplayer experience focused on deeper gameplay systems using GTA V’s engine and assets.'
where id = 11;

update public.journey
set description = 'Built a VS Code extension that drafts commit messages from staged changes, with support for multiple AI models.'
where id = 28;

commit;
