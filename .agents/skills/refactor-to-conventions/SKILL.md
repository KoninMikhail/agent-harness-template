---
name: refactor-to-conventions
description: >-
  Brings existing code in line with .agents/instructions/conventions.md: shared helpers, explicit
  config, module layout, naming, tests, and docs. Use on files a task already touches, or when the
  user asks for this refactor directly.
---

# Refactor to conventions

The rules are in [`conventions.md`](../../instructions/conventions.md). This skill is the
procedure for code written before them or before the stack-specific rules were added.

## Scope

- **Opportunistic (default):** only files the current task already changes. Do the refactor in a
  separate `refactor(<scope>): …` commit, before or after the task commit, never mixed into it.
- **Dedicated:** when the user asks for the refactor itself, work module by module, one commit
  per module.
- Never sweep the whole repository as a side effect of another task.
- Behavior stays the same. If a refactor would change behavior (a default, an error message an
  operator may rely on), stop and report instead.

## Steps

1. **Read the target conventions.** Read `conventions.md` and any stack-specific section added at
   bootstrap.
2. **Audit the scope.** List concrete deviations before changing anything. Use graphify when a
   code graph exists; use targeted searches documented in the conventions.
3. **Plan one commit per move.** Shared helper extraction, config-layer move, file split, or
   naming cleanup are separate commits when they are independent.
4. **Move, do not rewrite.** Keep the public API stable unless the user approved a change. Update
   imports explicitly; do not leave wrappers or copies behind.
5. **Keep tests green.** Run `bash scripts/verify.sh` after each commit. Do not lower the number
   of tests or weaken assertions.
6. **Update docs.** Fix paths in `.agents/instructions/` and `docs/` that the move made stale;
   commit docs separately as `docs(agents): …` / `docs(<area>): …`.
7. **Report.** List modules touched, files moved, checks, and anything left for later.

## Done when

- Every file in scope follows the target conventions, apart from documented exceptions.
- Public exports of every touched module are unchanged unless approved.
- `bash scripts/verify.sh` and `node scripts/check-links.mjs` are green after each commit.
