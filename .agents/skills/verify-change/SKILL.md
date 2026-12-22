---
name: verify-change
description: >-
  Verifies a change before it is committed or handed over: runs scripts/verify.sh and the docs
  link check, reviews the diff against the architecture and conventions, and syncs docs and the
  code graph. Use before every commit and before reporting a task as done.
---

# Verify a change

The goal is that the user never has to re-check your work. Run every step; report anything you
skipped and why.

## 1. Scope

```bash
git status --short
git diff --stat
```

List the files you changed. Files that were dirty before your task started are not yours: do
not format or stage them, but mention them if they make a check fail.

## 2. Mechanical checks

```bash
bash scripts/verify.sh
node scripts/check-links.mjs
```

All checks must pass. These are exactly what CI runs. On failure, use
[`fix-failing-checks`](../fix-failing-checks/SKILL.md).

`scripts/verify.sh` is filled during stack bootstrap. Once the stack is chosen, it must run every
project check (format check, typecheck, lint, tests — whatever applies), fastest first. Format
only the files you changed when the stack provides a formatter; do not reformat unrelated files.

If a check is not wired into `scripts/verify.sh` yet, run it manually, report it, and note the
gap under "Not run".

## 3. Diff self-review

Read your whole diff (`git diff`, plus new files) once, as a reviewer would. Check:

**Architecture**
- [ ] Dependencies point inward per `.agents/instructions/architecture.md`.
- [ ] Wiring lives only in the composition root.
- [ ] New external system → seam/interface plus a thin adapter; no logic in the adapter.
- [ ] No forbidden import across layers.

**Config and contracts**
- [ ] No new environment read outside the config layer.
- [ ] New config variable: parsed/validated in the config layer, fails at startup, listed in
      `.env.example` and `docs/03-reference/environment.md` (`add-config-field`).
- [ ] No new private copy of a general helper; it is shared or added with a test.
- [ ] Touched files with old deviations: fixed in a separate `refactor(…)` commit or left with a
      reason in the report.
- [ ] Contract/API change: types, validation, fixtures, docs; breaking change is a stop-gate item.

**Safety**
- [ ] No tokens, keys, or sensitive payloads in logs or fixtures.
- [ ] No secrets or `.env` files staged.
- [ ] Input validation and error paths are covered where the code touches external data.

**Hygiene**
- [ ] No edits to generated output, leftover debug output, commented-out code, or stray files.
- [ ] No new lint/type suppressions without a reason in the code.
- [ ] Comments state constraints only; no narration.
- [ ] Tests cover the new behavior and its failure path (the `testing` role).

Fix what you find, then rerun step 2.

## 4. Docs and memory bank

- Behavior, config, contract, or API changed → update the matching `docs/NN-*/` file.
- Structure, stack, or a stable pattern changed → update `.agents/instructions/`.
- Do not write task status anywhere in `docs/` or `.agents/`.

## 5. Code graph

After code changes, update the graph when graphify is available:

```bash
graphify update .
```

If `graphify` is not installed, say so in the report and continue.

## 6. Result

```text
Checks:   verify ✓/✗, links ✓/✗ (<N> files)
Format:   own files formatted | not needed
Review:   <issues found and fixed; "clean" if none>
Docs:     <files updated | not needed>
Not run:  <anything skipped, with reason>
```
