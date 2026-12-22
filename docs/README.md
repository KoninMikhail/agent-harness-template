# Documentation

**Agent Harness Template** is a stack-agnostic starting point for a new repository. It ships the
Mira-style agent harness and a documentation skeleton; the product and stack facts are filled
during [stack bootstrap](../.agents/workflows/stack-bootstrap.md).

> Sections are numbered directories `NN-kebab-case/`; folder order is the reading order. A
> compressed snapshot for AI agents is [`../.agents/README.md`](../.agents/README.md); task status
> lives in chat or the PR, plans live in [`.planning/`](../.planning/PROJECT.md).

## Sections

| # | Section | About | Entry point |
| --- | --- | --- | --- |
| 00 | [Onboarding](./00-onboarding/README.md) | First steps: template use, prerequisites, harness commands, bootstrap | [README](./00-onboarding/README.md) |
| 01 | [Concepts](./01-concepts/README.md) | Product overview, requirements, glossary, roadmap | [overview](./01-concepts/overview.md) |
| 02 | [Guides](./02-guides/README.md) | How-to: local development, working with Orca | [local development](./02-guides/local-development.md) |
| 03 | [Reference](./03-reference/README.md) | Facts: environment variables, contracts, CLI, configs | [environment](./03-reference/environment.md) |
| 04 | [Architecture](./04-architecture/README.md) | System design, layers, flows, **ADR** | [overview](./04-architecture/overview.md) · [adr](./04-architecture/adr/README.md) |
| 05 | [Operations](./05-operations/README.md) | Deployment, security, observability | [deployment](./05-operations/deployment.md) |

## How to read

- If you are new, start with [00-onboarding](./00-onboarding/README.md), then
  [01-concepts/overview](./01-concepts/overview.md).
- For facts (env, types, schemas, flags) — [03-reference](./03-reference/README.md).
- "Why it is built this way" — [04-architecture](./04-architecture/README.md) and the decision
  records in [04-architecture/adr](./04-architecture/adr/README.md).
- Operations — [05-operations](./05-operations/README.md).

## Template status

The sections below exist as ready-to-fill starters. During
[stack bootstrap](../.agents/workflows/stack-bootstrap.md), replace the notes with real project
facts, delete sections that do not apply, and keep this table of contents current.

## Related materials

- [`../.agents/README.md`](../.agents/README.md) — memory bank (compressed snapshot for AI agents).
- [`../AGENTS.md`](../AGENTS.md) — entry point for AI agents in the repository.
- [`../.planning/PROJECT.md`](../.planning/PROJECT.md) — project goals, requirements, phases.
