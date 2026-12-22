# <Project Name>

> **Template status:** fill this file during
> [stack bootstrap](../.agents/workflows/stack-bootstrap.md).

## What This Is

`<One paragraph: what the project is, who it is for, and why it exists.>`

## Core Value

`<The single outcome that matters most; one sentence.>`

## Requirements

### Validated

- (none yet)

### Active

- [ ] Choose the stack and bootstrap the repository (see
  [stack bootstrap](../.agents/workflows/stack-bootstrap.md))
- [ ] `<First useful milestone requirement>`

### Out of Scope

- `<What the project explicitly will not do>`

## Context

`<Current state, key constraints, existing decisions, links to docs.>`

## Constraints

- **Stack:** TBD — fill at bootstrap
- **Architecture:** TBD — see [`.agents/instructions/architecture.md`](../.agents/instructions/architecture.md)
- **Secrets:** never commit `.env` or tokens
- **Checks:** `node scripts/check-links.mjs` and `bash scripts/verify.sh`

## Key Decisions

| Decision | Rationale | Outcome |
| --- | --- | --- |
| Use the Mira-style agent harness | Shared memory bank, rules, skills, workflows, and docs structure across projects | Accepted |
| Keep the stack open in the template | The harness is reusable before the stack is chosen | Accepted — fill at bootstrap |

## Evolution

This document is updated at phase and milestone boundaries.

**After each phase:**
1. A requirement is refuted → into Out of Scope with a reason
2. A requirement is validated → into Validated with a link to the phase
3. A new requirement → into Active
4. A decision → into Key Decisions
5. "What This Is" is still true → correct it if it has drifted

**After a milestone:** check Core Value, Out of Scope, and Context against the code.

---
*Last updated: template creation*
