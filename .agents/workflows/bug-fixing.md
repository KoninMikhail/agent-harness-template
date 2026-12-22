# Bug fixing

Something works wrong. Find the root cause, pin it with a failing test, fix it, keep the fix
small.
Not for: a red check you just caused
([`fix-failing-checks`](../skills/fix-failing-checks/SKILL.md) alone is enough).

```
- [ ] 1. Describe the symptom precisely
- [ ] 2. Locate the layer
- [ ] 3. Reproduce with a failing test
- [ ] 4. Fix the root cause
- [ ] 5. Verify and look for siblings
- [ ] 6. Commit and report
```

## 1. Symptom

Write down: what was expected, what happened, on which input/event/config, and whether it is
reproducible. Without a concrete example (log line, command, input), ask for one before guessing.
Never reproduce against production services or real credentials from the agent session.

## 2. Locate the layer

Run graphify on the symptom first when the code graph exists (`graphify query "<symptom>"`). Use
the lookup table in [`codebase-map.md`](../instructions/codebase-map.md) and the layer map in
[`architecture.md`](../instructions/architecture.md). State a one-line hypothesis before reading
further.

## 3. Reproduce

Write the failing test first ([`testing`](../agents/testing.md)): smallest input, fakes at the
I/O boundary, no network. Run it and see it fail for the reason you expect. Use the test command
documented in [`tech-stack.md`](../instructions/tech-stack.md).

If the bug cannot be reproduced in a unit test (transport, integration, environment), say so and
reproduce it in the narrowest safe environment documented in the project guides.

## 4. Fix

Change the smallest thing that makes the test pass, in the layer that owns the behavior. Do not
patch a symptom in an adapter when the decision lives in the domain layer.

Stop and ask ([`autonomous-task`](../skills/autonomous-task/SKILL.md) §3) when the right fix
changes a public contract, config semantics, stored data schema, auth, or deploy behavior.

## 5. Verify and look for siblings

- Run [`verify-change`](../skills/verify-change/SKILL.md).
- Search for the same pattern elsewhere (`graphify explain "<concept>"`, then targeted search).
  Fix siblings in the same commit only when they are the same bug; otherwise list them in the
  report.
- If the bug came from a wrong doc, fix the doc too.

## 6. Commit and report

`fix(scope): <what is now correct>`; the body says the cause and how the test pins it. Report in
the format of `autonomous-task` §8, with the root cause in "Changes".

## Done when

- A test fails without the fix and passes with it.
- The root cause is named, not only the symptom.
- `scripts/verify.sh` and the docs link check are green.
