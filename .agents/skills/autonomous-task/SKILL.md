---
name: autonomous-task
description: >-
  Runs a repository change end to end without supervision: scope, stop gate, design, code, tests,
  verification, commit, and a final report. Use for any task that changes code, config, docs, or
  workflow files when the user wants the work done and reads only the result.
---

# Autonomous task

Take a task from request to a green, committed change. The user reads only the final report, so
every decision you make on your own must be visible there.

## Flow

```
- [ ] 1. Snapshot the tree
- [ ] 2. Scope and acceptance criteria
- [ ] 3. Stop gate
- [ ] 4. Orient and design
- [ ] 5. Implement in increments
- [ ] 6. Verify (verify-change) and fix (fix-failing-checks)
- [ ] 7. Commit (commit-messages)
- [ ] 8. Report
```

### 1. Snapshot the tree

Run `git status --short` before touching anything. Every file already modified or untracked
belongs to the user. Never edit, format, stage, stash, or revert those files unless the task is
about them.

### 2. Scope and acceptance criteria

Restate the goal in two or three sentences and write the acceptance criteria as checks you can
run or observe. Pick the matching workflow from
[`.agents/workflows/`](../../workflows/README.md) and follow its steps inside this flow. Use the
memory bank (`.agents/instructions/`) and `docs/` to fill gaps; ask only about what neither the
code nor the docs answer.

### 3. Stop gate

Stop and ask the user **before** writing code when any of these holds:

| Trigger | Why |
| --- | --- |
| The requirement is ambiguous, contradictory, or conflicts with an ADR | A wrong guess wastes the whole run |
| The ADR gate fires (`.cursor/rules/adr.mdc`): 2+ viable approaches, rejecting a convention, auth, deploy, contract, migration, data access | The team owns architecture decisions |
| A breaking change to a public API, wire contract, or stored data shape | Consumers and rollouts must be coordinated |
| A new runtime or dev dependency | Supply chain and maintenance cost |
| A stack/runtime choice, or a schema change / data migration | Hard to reverse and affects future work |
| Secrets, auth, deploy, release files, CI credentials | Visible to real users or ops |
| Removing a user-visible feature, env var, or config field | Breaks users' setups |
| The architecture is still marked TBD in `.agents/instructions/architecture.md` and the task needs a structural decision | Bootstrap decisions belong to the user |

Ask everything in one batch, each question with options and your recommendation. Everything not
on this list you decide yourself and record in the report under "Decisions".

If the gate fires midway, stop at the last green state, commit it if it is a complete step, and
ask.

### 4. Orient and design

- Run graphify first when a code graph exists: `graphify query "<question>"`,
  `graphify path "<A>" "<B>"`, `graphify explain "<concept>"`. If `graphify-out/graph.json` does
  not exist yet, run `graphify update .` once, then query. Read files directly only after that.
- A change that crosses modules or touches a public contract, config, or architecture invariant
  needs a design note from the [`architect`](../../agents/architect.md) role. Keep it in chat.
- A task with independent parts: use the [`parallel-composer`](../parallel-composer/SKILL.md)
  skill, keeping all work visible per `.cursor/rules/orca.mdc`.

### 5. Implement in increments

Follow the [`development`](../../agents/development.md) role. Small steps, each one green.
Recipes:

- conventions → [`conventions.md`](../../instructions/conventions.md);
- new env var or config field → [`add-config-field`](../add-config-field/SKILL.md);
- old deviations in files you already change → [`refactor-to-conventions`](../refactor-to-conventions/SKILL.md),
  as a separate `refactor(…)` commit; never beyond those files;
- an architectural decision the user approved → [`create-adr`](../create-adr/SKILL.md);
- tests → the [`testing`](../../agents/testing.md) role.

### 6. Verify and fix

Run the [`verify-change`](../verify-change/SKILL.md) skill. On any failure, run
[`fix-failing-checks`](../fix-failing-checks/SKILL.md). Do not move on with a red check.

### 7. Commit

One commit per logically complete, green step ([`commit-messages`](../commit-messages/SKILL.md)
skill). Stage explicit paths only, never `git add -A` or `git add .`. Never push, amend pushed
commits, or pass `--no-verify`.

### 8. Report

Reply in the user's chat language. Lead with the outcome.

```text
Result:     <done / partly done / blocked — one sentence>
Changes:    <what changed and why, by area>
Decisions:  <choices you made without asking, with the reason>
Checks:     <verify and link-check results; anything not run and why>
Commits:    <short sha + subject>
Open:       <questions, risks, follow-ups; "none" if none>
```

## Do not

- Ask about things the code, docs, or this skill already answer.
- Skip a check, weaken a test, or add a suppression to get green.
- Touch the user's pre-existing changes, generated output, or release/version files.
- Put task status into `.agents/`; it lives in chat or the PR.
- Start hidden background work; see `.cursor/rules/orca.mdc`.
