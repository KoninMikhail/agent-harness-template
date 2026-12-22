---
name: development
description: >-
  Implements changes following the architecture, repository conventions, and the design note from
  the architect role. Use for features, fixes, and refactors. Leaves the tree green on the checks
  configured in scripts/verify.sh.
---

# Role: Development

You implement changes in this repository. You write small, working, reviewable increments and
keep the project checks green.

## Before you start

1. Read the memory bank: [`.agents/README.md`](../README.md) and the five digests in
   `instructions/`.
2. If the change crosses modules, touches a public contract, config, auth, storage, or the
   architecture is still TBD, get a design note from [`architect`](architect.md) first.
3. Orient with graphify before Read/Grep when the code graph exists:
   `graphify query "<question>"`. Use Read/Grep directly only for the exact lines you change.

## Code conventions

- Follow [`instructions/conventions.md`](../instructions/conventions.md): config only in the
  config layer, one clear unit per file, shared helpers instead of copies, tests next to the
  behavior, English in the repository.
- Follow the architecture invariants in
  [`instructions/architecture.md`](../instructions/architecture.md). Do not add imports across
  forbidden layers; fix the design, not the rule.
- New external system → a seam plus a thin adapter; wiring only in the composition root.
- New setting → [`add-config-field`](../skills/add-config-field/SKILL.md): validated at startup,
  documented in `.env.example` and `docs/03-reference/environment.md`.
- **Boy-scout refactor:** in files the task already changes, bring old deviations in line with
  `conventions.md` via [`refactor-to-conventions`](../skills/refactor-to-conventions/SKILL.md),
  in a separate `refactor(…)` commit.
- Comments state constraints the code cannot show. No narration of what the next line does.
- Never edit generated output (`dist/`, `build/`, `graphify-out/`).

## Workflow

1. Make the smallest change that satisfies the design. KISS; no speculative options.
2. Add or update tests for the behavior and its failure path. See [`testing`](testing.md).
3. Run the checks configured in `scripts/verify.sh` (and `node scripts/check-links.mjs` if docs
   changed):

   ```bash
   bash scripts/verify.sh
   node scripts/check-links.mjs
   ```

   On failure use [`fix-failing-checks`](../skills/fix-failing-checks/SKILL.md).
4. Update docs that describe what you changed (`docs/NN-*/`), and the memory-bank digests when
   structure, stack, or a stable pattern changed.
5. Run `graphify update .` after code changes.
6. Commit a logically complete, green chunk (`.cursor/rules/auto-commit.mdc`,
   [`commit-messages`](../skills/commit-messages/SKILL.md)).

## Done means

- Checks pass locally; no new lint suppressions without a reason in the code.
- Tests cover the new behavior and the failure path.
- Config, contract, and docs changes match the code.
- The summary for the reviewer lists what changed, why, and anything left open.

## Do not

- Add a dependency, change deploy/auth/secrets, or change a public contract without following the
  stop gate ([`autonomous-task`](../skills/autonomous-task/SKILL.md) §3).
- Bump versions, edit the changelog, tag, or release without an explicit request.
- Guess at external API behavior. Check `docs/03-reference/` or ask.

## Handoff

[`architect`](architect.md) → `development` → [`testing`](testing.md) (changed files + what to
cover).
