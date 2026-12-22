# Project brief

> **Template status:** the product and stack are not chosen yet. Fill this file during
> [`.agents/workflows/stack-bootstrap.md`](../workflows/stack-bootstrap.md).

## What this is

`<Project Name>` — `<one or two sentences: what it does, for whom, why it exists>`.

Product overview: [`docs/01-concepts/overview.md`](../../docs/01-concepts/overview.md).

## Flow

`<Main end-to-end flow in one or two lines: input → decision/processing → output.>`

## Boundaries

- `<What the project is not and will not do.>`
- `<Explicit non-goals, integrations that are out of scope, or constraints.>`

## Locked decisions

| Aspect | Decision |
| --- | --- |
| Language / stack | TBD — fill at bootstrap |
| Architecture | TBD — fill at bootstrap |
| Processes / runtime | TBD — fill at bootstrap |
| Storage / queue | TBD — fill at bootstrap |
| External services | TBD — fill at bootstrap |
| Secrets | Never commit secrets; document variables in `.env.example` and `docs/03-reference/environment.md` |

## Current stage

Bootstrap: the agent harness is ready, the application stack is not chosen yet.
Goals, requirements, and phases live in [`.planning/PROJECT.md`](../../.planning/PROJECT.md).
