# Local development

> **Template status:** fill during stack bootstrap with the real install, run, and test commands.

## Prerequisites

See [Quick start](../00-onboarding/README.md#prerequisites). Add stack-specific versions and tools
here once chosen.

## Setup

```bash
cp .env.example .env
# fill in local values, then install dependencies with the chosen package manager
```

## Commands

| Task | Command |
| --- | --- |
| Full check | `bash scripts/verify.sh` |
| Docs link check | `node scripts/check-links.mjs` |
| Narrow tests / typecheck / lint | `<fill from .agents/instructions/tech-stack.md>` |

## Dev loop

1. Read the memory bank and pick a workflow in
   [`.agents/workflows/README.md`](../../.agents/workflows/README.md).
2. Make a small change and add or update tests.
3. Run `bash scripts/verify.sh` and `node scripts/check-links.mjs`.
4. Run `graphify update .` after code changes when graphify is available.
5. Commit a green, logically complete chunk
   ([`commit-messages`](../../.agents/skills/commit-messages/SKILL.md)).

## Where code goes

See [`.agents/instructions/codebase-map.md`](../../.agents/instructions/codebase-map.md) and
[`.agents/instructions/architecture.md`](../../.agents/instructions/architecture.md).
