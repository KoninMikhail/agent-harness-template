# Code conventions

> **Template status:** the stack is not chosen yet. Keep the general rules below and add
> stack-specific sections during stack bootstrap. Apply these conventions to files a task
> already touches; do not sweep the whole repository as a side effect of another task.

## 1. Repository language

All code, comments, docs, commits, and PR text in git are English. Chat with the user follows
`.cursor/rules/language.mdc` (Russian by default).

## 2. Configuration is explicit

- Read environment/configuration only in the dedicated config layer.
- Validate values at startup and fail with a message that names the invalid variable.
- Pass typed values down; do not scatter raw environment reads across the codebase.
- Document every variable in `.env.example` and `docs/03-reference/environment.md`.
- Never commit real secrets.

## 3. Module layout

- One clear unit per file; file name matches the unit and stays consistent in casing.
- Public module APIs go through an explicit barrel/index; barrels only re-export.
- Internal imports reference files directly; cross-module imports go through the public API.
- Keep general-purpose helpers in a shared location; never copy the same helper into several
  modules.

## 4. Naming

- Follow one naming convention per language and record it here at bootstrap.
- Booleans read as predicates (`isReady`, `hasAccess`), actions as verbs (`parseConfig`).
- Avoid abbreviations unless they are domain terms; add domain terms to
  [`docs/01-concepts/domain-glossary.md`](../../docs/01-concepts/domain-glossary.md).

## 5. Tests

- Tests sit next to the code or in the stack-standard test tree; document the choice.
- No network or real services in unit tests; use fakes at the I/O boundary.
- Deterministic: fixed clocks/dates, no sleeps, no order dependence between tests.
- Every bug fix gets a failing test first; cover the failure path, not only the happy path.

## 6. Dependencies

- Ask before adding a runtime or dev dependency (stop-gate item).
- Prefer the standard library and existing dependencies over a new package.
- Use utility libraries already present in the stack instead of hand-rolled equivalents.

## 7. Documentation

- Numbered docs live in `docs/NN-*/` (rule `docs-structure.mdc`).
- Memory-bank digests summarize and link; they do not duplicate long docs.
- Stable decisions go to an ADR; task status stays in chat or the PR.
