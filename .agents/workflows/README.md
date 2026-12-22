# Workflows

A workflow is the order of steps for one kind of task. It says *what to do next* and links to
the role prompts in [`../agents/`](../agents/) and the skills in [`../skills/`](../skills/) for
*how*. Workflows do not repeat those files; when they disagree, the skill or role wins and the
workflow gets fixed.

Every workflow assumes you already read the memory bank ([`../README.md`](../README.md)) and run
graphify before Read/Grep when the code graph exists (`.cursor/rules/graphify.mdc`).

## Pick a workflow

| Task | Workflow |
| --- | --- |
| Repository just created from the template, stack chosen or placeholders still unfilled | [`stack-bootstrap.md`](stack-bootstrap.md) |
| New behavior: a feature, config option, public API, integration | [`feature-development.md`](feature-development.md) |
| Something works wrong: crash, wrong output, regression, red test | [`bug-fixing.md`](bug-fixing.md) |
| "Update memory bank" or docs drifted from the code | [`memory-bank-sync.md`](memory-bank-sync.md) |

A task that fits two workflows follows the broader one and pulls in the steps of the narrower
one at the matching point.

## Shared rules

- Unsupervised runs go through [`autonomous-task`](../skills/autonomous-task/SKILL.md). Its stop
  gate applies to every workflow here.
- Snapshot the tree first (`git status --short`). Pre-existing changes belong to the user.
- Every commit is green: [`verify-change`](../skills/verify-change/SKILL.md), then
  [`commit-messages`](../skills/commit-messages/SKILL.md). No push, no release without a request.
- Task status lives in chat or the PR. Never write it into `.agents/` or `docs/`.
- Keep background work visible: `.cursor/rules/orca.mdc` and
  [`docs/02-guides/working-with-orca.md`](../../docs/02-guides/working-with-orca.md).
