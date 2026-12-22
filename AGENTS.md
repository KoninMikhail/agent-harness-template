# Project Instructions

## Mandatory Instructions

Read before any task:

- `.agents/README.md`
- `.agents/instructions/project-brief.md`
- `.agents/instructions/tech-stack.md`
- `.agents/instructions/architecture.md`
- `.agents/instructions/codebase-map.md`
- `.agents/instructions/conventions.md`

Then pick a workflow from `.agents/workflows/README.md` and follow it.

## Rules

Follow the project rules in:

- `.cursor/rules/`

## Skills

Available skills are located in:

- `.agents/skills/`

## Workflows

Follow relevant workflows from:

- `.agents/workflows/`

## Visibility and background work

Everything that continues after a turn ends must be visible to the user and announced.
Never leave hidden background subagents or background shell processes running. In an Orca
session, delegate through Orca workers and long-running processes through Orca terminals.
See [`docs/02-guides/working-with-orca.md`](docs/02-guides/working-with-orca.md) and
`.cursor/rules/orca.mdc`.
