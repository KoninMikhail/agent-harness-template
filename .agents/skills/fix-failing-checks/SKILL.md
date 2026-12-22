---
name: fix-failing-checks
description: >-
  Fixes a failing check reported by scripts/verify.sh, the stop hook, or CI by finding the root
  cause without weakening tests or suppressing rules, and stops with a report after a bounded
  number of attempts.
---

# Fix failing checks

## 1. Triage

Fix in the order the checks run in `scripts/verify.sh` — usually format/typecheck/lint first, then
tests, because earlier failures cause later ones. Read the **first** error in full before changing
anything.

Narrow the loop to the failing unit. Use the stack commands documented in
[`instructions/tech-stack.md`](../../instructions/tech-stack.md); examples of narrowing:

```bash
# run only the failing test file / package / module
<narrow test command from tech-stack.md>
# run typecheck or lint on one file or package
<narrow typecheck/lint command from tech-stack.md>
```

If the stack does not document narrow commands yet, run `bash scripts/verify.sh` and fix the
first failure before rerunning.

## 2. Whose failure is it

Compare the failing files with the files you changed (`git diff --name-only`) and with the
snapshot taken at the start of the task.

- Your change broke it → fix it.
- It fails in files you did not touch and does not depend on your change → do not fix it.
  Report it to the user with the error and stop working on it.
- Unsure → say so in the report; do not guess.

Never use `git stash`, `git checkout -- <file>`, or `git reset` to test a hypothesis: the tree
may hold the user's uncommitted work.

## 3. Fix the root cause

Write down a one-line hypothesis, change the smallest thing that tests it, rerun the narrow
check, then the full check.

| Check | Typical causes |
| --- | --- |
| typecheck / compile | a signature changed but a fake or caller did not; missing import; wrong type instead of a seam |
| lint / format | unused code, layer boundary, naming; fix the code, do not disable the rule |
| test | behavior changed on purpose → update the assertion **and** say so in the report; otherwise the code is wrong |
| config validation | missing variable or invalid default; fail message must name the variable |

## 4. Forbidden fixes

- Deleting, skipping, or loosening a test or assertion to make it pass.
- Suppressing the compiler/linter (`@ts-ignore`, `eslint-disable`, `# noqa`, config changes) instead
  of fixing the code, unless the task itself is that config.
- Editing generated output or unrelated config to get green.

## 5. Bounded attempts

- At most **3 attempts per distinct failure**. An attempt is one hypothesis plus a rerun.
- A test that fails once and passes on an unchanged rerun is flaky: report the test name; do not
  hide it.
- After 3 failed attempts, stop. Leave the tree in the last state that compiles, do not commit
  the broken step, and report:

```text
Failing:     <check, file, test name, first error line>
Tried:       <hypotheses and what each showed>
Suspect:     <most likely cause>
Need:        <what decision or information unblocks it>
```
