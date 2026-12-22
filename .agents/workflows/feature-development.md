# Feature development

New behavior in this repository, from request to a committed, green change.
Not for: fixes ([`bug-fixing.md`](bug-fixing.md)), docs-only sync
([`memory-bank-sync.md`](memory-bank-sync.md)).

```
- [ ] 1. Scope and acceptance criteria
- [ ] 2. Stop gate
- [ ] 3. Design note (architect)
- [ ] 4. ADR gate
- [ ] 5. Implement in increments (development)
- [ ] 6. Tests (testing)
- [ ] 7. Verify, docs, graph
- [ ] 8. Commit and report
```

## 1. Scope

Restate the goal and the user-visible effect in two or three sentences. Write acceptance criteria
as checks you can run (a test, a command that prints the expected output, a config that parses).

Check the project boundaries in
[`.agents/instructions/project-brief.md`](../instructions/project-brief.md) first. A request that
crosses a boundary goes back to the user before anything else.

## 2. Stop gate

Use the table in [`autonomous-task`](../skills/autonomous-task/SKILL.md) §3. Ask in one batch,
with options and a recommendation.

## 3. Design note

Required when the change crosses modules or touches a public contract, config, or an
architecture invariant. Follow [`architect`](../agents/architect.md) and keep the note in chat.

Place the change in the layers from
[`.agents/instructions/architecture.md`](../instructions/architecture.md). Keep wiring in the
composition root and external systems behind a seam plus a thin adapter.

## 4. ADR gate

`.cursor/rules/adr.mdc`: two or more viable approaches, a rejected convention, or a change to
auth, deploy, contract, migration, or data access needs an ADR. Propose it to the user; write it
with [`create-adr`](../skills/create-adr/SKILL.md) only after approval.

## 5. Implement

Follow [`development`](../agents/development.md). Small steps that each pass the checks. Follow
[`conventions.md`](../instructions/conventions.md). Old deviations in files you touch go into a
separate `refactor(…)` commit
([`refactor-to-conventions`](../skills/refactor-to-conventions/SKILL.md)).

Independent parts with disjoint files can fan out with
[`parallel-composer`](../skills/parallel-composer/SKILL.md) (manual invocation only), keeping all
work visible per `.cursor/rules/orca.mdc`.

## 6. Tests

Follow [`testing`](../agents/testing.md): fakes at the I/O boundary, no network, the happy path
and the failure path. Add or update the contract/fixture tests when a contract changed.

## 7. Verify, docs, graph

Run [`verify-change`](../skills/verify-change/SKILL.md); on red, run
[`fix-failing-checks`](../skills/fix-failing-checks/SKILL.md). Update the `docs/NN-*/` file that
describes the behavior, and update `docs/03-reference/environment.md` if a config field was added.
Run `graphify update .` when code changed and graphify is available.

## 8. Commit and report

`feat(scope): …`, one commit per green step
([`commit-messages`](../skills/commit-messages/SKILL.md)). A breaking change is
`feat(scope)!:` with a `BREAKING CHANGE:` footer. Report in the format of `autonomous-task` §8.

## Done when

- Acceptance criteria are met and shown by tests.
- `scripts/verify.sh` and the docs link check are green; docs match the code.
- Every decision made without asking is listed in the report.
