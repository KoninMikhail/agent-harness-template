# Workstreams (GSD)

A workstream is a parallel line of work with its own requirements, roadmap, state, and phase
documents. The template starts with no active workstream; `.planning/active-workstream` names the
default one (`core`).

When a workstream starts, create `.planning/workstreams/<name>/` with:

```text
REQUIREMENTS.md    # acceptance criteria per requirement ID and phase
ROADMAP.md         # phases, goals, exit criteria
STATE.md           # current phase/plan, milestone, accumulated decisions
phases/            # NN-MM-PLAN.md / NN-MM-SPEC.md / NN-MM-SUMMARY.md per phase and plan
```

Guidelines:

- Task status belongs in `STATE.md` / `SUMMARY.md` or the PR, not in the memory bank.
- A plan's acceptance criteria must be verifiable with `bash scripts/verify.sh` or an explicit
  manual check.
- Update `STATE.md` at plan boundaries.
- Keep the workstream's requirements aligned with
  [`docs/01-concepts/requirements.md`](../../docs/01-concepts/requirements.md) and
  [`.planning/PROJECT.md`](../PROJECT.md).

Example layout:

```text
.planning/workstreams/
└── core/
    ├── REQUIREMENTS.md
    ├── ROADMAP.md
    ├── STATE.md
    └── phases/
        └── 01-<slug>/
```
