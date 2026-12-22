# Codebase map (GSD)

This directory holds the codebase analysis used by GSD planning:

- `ARCHITECTURE.md` — components, layers, flows
- `CONCERNS.md` — tech debt, risks, known gaps
- `CONVENTIONS.md` — naming and code style found in the code
- `INTEGRATIONS.md` — external services and APIs
- `STACK.md` — languages, runtime, tools
- `STRUCTURE.md` — directory layout and purposes
- `TESTING.md` — test frameworks, layout, commands

The files are **not** generated yet: the template has no application code.

After the stack bootstrap:

1. Run the GSD codebase-mapping command (`/gsd-map-codebase`) when GSD is installed, or
2. Fill the files manually from the real code, and
3. Keep them updated on structural changes (see
   [`.agents/workflows/memory-bank-sync.md`](../../.agents/workflows/memory-bank-sync.md)).

The short agent-facing digests live in
[`.agents/instructions/`](../../.agents/instructions/project-brief.md).
