Add only what the current request requires. If something can be removed without affecting the requested result, leave it out.

- Before writing custom logic, check existing project utilities and maintained libraries for supported functionality. Prefer their documented APIs over handwritten parsing, regex, validation, API requests, or interaction handling. Apply this throughout the codebase, not only UI. Keep custom logic only where existing tools don’t cover the requirement; don’t add a dependency unless it meaningfully simplifies the implementation.
- Never modify existing component implementations in `components/ui/`. Adding unmodified official shadcn components when needed is allowed, as is staging and committing those additions. Use their public props and composition, and keep app-specific behavior outside that directory.
- Consult the official shadcn MCP before implementing UI. Prefer existing components and their documented composition and defaults. If MCP is unavailable, consult the official documentation and installed component source.
- Start with the existing components' documented composition, props, and defaults. Use their built-in layout and behavior before introducing custom controls, state wiring, or CSS overrides.
- Keep the component tree direct. Every additional function, wrapper, provider, and state field must serve a concrete current requirement. Do not add structure for assumed behavior or future features.
- Proactively split pages into focused components for distinct sections or responsibilities, each in its own file following the project's component organization. Keep page files focused on route concerns, data loading, and composing those components. Do this as part of implementation without waiting for a reminder; avoid extracting trivial markup that has no separate responsibility.
- Work one requested step at a time. Respect the user's chosen architecture and treat their simplified implementation as the baseline. Do not reintroduce complexity they removed.
- Approval to start a feature is not approval to invent its product behavior. Before implementing unresolved choices that affect the user's experience, ask concise questions and wait for the answers. Confirm only what remains undecided; do not reopen decisions already made.
- Confirm where data should be saved, how long it should persist, and whether it should sync before choosing a storage approach. Do not silently substitute browser storage for database persistence or an external service, or introduce a temporary storage solution without agreement.
- Confirm a feature's rules before turning them into code. For priority tiers, agreeing to weighted shuffle does not approve tier names, tier count, weights, scope, fixed repeat counts, or queue-generation behavior. Propose a concrete playback example and get agreement on the unresolved rules first.
- A commentary announcement or an unanswered optional question is not approval of a product decision. Continue independent authorized work while waiting, but leave dependent implementation pending.
- When fixes start accumulating positioning rules, specificity overrides, or state workarounds, revisit the underlying composition and simplify it. Do not modify shared components merely to compensate for an unnecessarily complicated caller.
- Use the project's working development setup for previews. Do not change project configuration solely to accommodate the agent's tooling or choice of preview address.
- Always verify UI issues and changes in the browser: inspect the rendered appearance and exercise the relevant interactions before giving a definitive diagnosis or reporting a fix as complete. Code inspection, screenshots supplied by the user, type checks, and successful page responses alone do not establish current visual or interactive correctness. If browser verification is blocked, report the blocker and distinguish what was confirmed from what remains unverified.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Scope continuity and completion

- Before acting on a follow-up such as "do it" or "do everything," review the earlier conversation and recover the full agreed scope, including accepted decisions and outstanding work.
- Distinguish suggestions from agreed actions. If an earlier choice remains ambiguous, clarify that specific choice while continuing independent authorized work; do not silently omit it or downgrade it to optional.
- Keep track of every agreed item through completion. Later questions, corrections, and short replies do not erase earlier commitments.
- Distinguish work that is prepared locally, published, verified, or blocked. A local change is not a live fix, and a submitted request is not a verified outcome.
- Before reporting completion, reconcile the result against the full agreed scope. Name every unfinished item and its concrete blocker or next step. Use "done" or "everything" only when all agreed work is complete.
- When the user points out an omission, review the whole prior scope for other omissions rather than addressing only the latest example. Apply corrections to the ongoing work instead of merely promising to improve.
