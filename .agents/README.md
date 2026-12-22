# Agent assets — Agent Harness Template

Memory bank: a short, stable snapshot of the project. Read it before every task.
It links to [`docs/`](../docs/README.md) instead of copying it. Task status lives in chat or
the PR, never here.

> **Template status:** the harness is pre-wired and the application stack is not chosen yet.
> Run [`.agents/workflows/stack-bootstrap.md`](workflows/stack-bootstrap.md) to replace the
> TODOs with real project facts.

## Read in order

1. [`instructions/project-brief.md`](instructions/project-brief.md) — what the project is,
   boundaries, locked decisions
2. [`instructions/tech-stack.md`](instructions/tech-stack.md) — stack, commands, env, external
   services
3. [`instructions/architecture.md`](instructions/architecture.md) — layers, processes, flows
4. [`instructions/codebase-map.md`](instructions/codebase-map.md) — repo tree, lookup table,
   where new code goes
5. [`instructions/conventions.md`](instructions/conventions.md) — config, module layout, tests,
   dependencies, docs (read before writing or editing code)

## Full docs (source of truth)

| Need | Go to |
| --- | --- |
| First run, local env | [`docs/00-onboarding/`](../docs/00-onboarding/README.md) |
| Product overview, glossary, roadmap | [`docs/01-concepts/`](../docs/01-concepts/README.md) |
| How-to guides, stack bootstrap, Orca workflow | [`docs/02-guides/`](../docs/02-guides/README.md) |
| Env, contracts, CLI, reference facts | [`docs/03-reference/`](../docs/03-reference/README.md) |
| Architecture and architecture decisions | [`docs/04-architecture/`](../docs/04-architecture/README.md), [`adr/`](../docs/04-architecture/adr/README.md) |
| Deploy, security, operations | [`docs/05-operations/`](../docs/05-operations/README.md) |

## Layout of `.agents/`

- `instructions/` — memory-bank digests, one stable topic per file.
- `skills/<name>/SKILL.md`, `workflows/`, `agents/` — procedures, flows, role prompts (not memory).
- Role prompts in `agents/`: [`architect`](agents/architect.md) (design note, ADR gate),
  [`development`](agents/development.md) (implementation), [`testing`](agents/testing.md) (tests,
  gaps). Flow: architect → development → testing.
- Workflows in `workflows/` chain roles and skills per task kind: feature, bug, memory-bank sync,
  stack bootstrap. Pick one in [`workflows/README.md`](workflows/README.md).
- Agent rules: [`.cursor/rules/`](../.cursor/rules/workflows.mdc). `docs/_ai/` only redirects here.

## Skills

Cursor loads skills from `.agents/skills/`. Start unsupervised work with `autonomous-task`; it
calls the others.

| Skill | Use for |
| --- | --- |
| [`autonomous-task`](skills/autonomous-task/SKILL.md) | A change end to end: stop gate, design, code, checks, commit, report |
| [`verify-change`](skills/verify-change/SKILL.md) | Checks and diff self-review before every commit |
| [`fix-failing-checks`](skills/fix-failing-checks/SKILL.md) | Red checks: root cause, bounded attempts |
| [`commit-messages`](skills/commit-messages/SKILL.md) | Conventional Commits, scopes, staging, Windows |
| [`create-adr`](skills/create-adr/SKILL.md) | Writing and superseding ADRs |
| [`add-config-field`](skills/add-config-field/SKILL.md) | New env var or config field with validation, tests, docs |
| [`refactor-to-conventions`](skills/refactor-to-conventions/SKILL.md) | Bring touched files in line with `conventions.md` |
| [`parallel-composer`](skills/parallel-composer/SKILL.md) | Visible fan-out of independent subtasks (manual invocation) |

Safety net: the project `stop` hook ([`.cursor/hooks.json`](../.cursor/hooks.json)) runs
`scripts/verify.sh` when a turn ends with unchecked changes outside docs/agents/planning, and
sends the agent back on failure.

## Visibility and Orca

Everything that continues after a turn ends must be visible to the user and announced. Use Orca
workers/terminals when Orca is available; never leave hidden background subagents or shell
processes. Details: [`docs/02-guides/working-with-orca.md`](../docs/02-guides/working-with-orca.md)
and `.cursor/rules/orca.mdc`.

## Updating

Update `instructions/` when structure, stack, or a stable pattern changes. On "update memory bank",
re-check every digest against the code: `codebase-map` / `architecture` first, then `tech-stack`,
then the rest.
