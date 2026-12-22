# Codebase map

Conventions: [`conventions.md`](conventions.md).

> **Template status:** application directories do not exist until the stack bootstrap. Fill the
> real tree and lookup table once the first code lands; keep it current on structural changes.

## Tree

```text
.agents/      memory bank, roles, skills, workflows
.cursor/      Cursor rules and stop hook
.planning/    GSD planning scaffold
docs/         numbered documentation
scripts/      verify entrypoint and utilities
templates/    README profiles
```

Add the application directories here after the bootstrap (for example `src/`, `app/`, `tests/`).

## Lookup

| Looking for | Where |
| --- | --- |
| Entry points / wiring | TBD after bootstrap |
| Configuration | `docs/03-reference/environment.md` |
| Architecture invariants | `.agents/instructions/architecture.md` |
| Checks and tests | `.agents/instructions/tech-stack.md`, `scripts/verify.sh` |
| Agent procedures | `.agents/skills/` |
| Task workflows | `.agents/workflows/` |

## Where new code goes

TBD. Update this file during every structural change or "update memory bank".
