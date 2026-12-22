# Stack bootstrap

Use this right after creating a repository from the template: the application stack is chosen and
the placeholders must turn into real project facts and real checks.
Not for: normal feature work in an already bootstrapped repository.

```
- [ ] 1. Confirm the stack and scope
- [ ] 2. Fill the memory bank
- [ ] 3. Fill the docs
- [ ] 4. Pick a README profile and write the landing page
- [ ] 5. Wire checks: scripts/verify.sh, stop hook, CI
- [ ] 6. Fill GSD planning
- [ ] 7. Remove placeholders, verify, commit
```

## 1. Confirm the stack and scope

Ask the user for anything not stated in the request, in one batch with options and a
recommendation:

- language, runtime, and package manager;
- framework(s), storage/queue, external services;
- testing, linting, formatting, and typechecking tools;
- deploy target and CI expectations;
- project purpose, boundaries, and first milestone.

This is a stop-gate decision ([`autonomous-task`](../skills/autonomous-task/SKILL.md) §3). If
there are two realistic approaches with trade-offs, record the choice with
[`create-adr`](../skills/create-adr/SKILL.md) after the user approves it.

## 2. Fill the memory bank

Replace every placeholder in `.agents/instructions/`:

- `project-brief.md` — what the project is, boundaries, locked decisions, current stage.
- `tech-stack.md` — stack, exact local commands, environment variables, external services,
  deploy/release facts.
- `architecture.md` — layers and dependency rule, processes/entrypoints, main flows, where new
  code goes, invariants.
- `codebase-map.md` — real directory tree, lookup table, where a typical module lives.
- `conventions.md` — keep the general rules and add stack-specific naming, module layout, test
  layout, and tooling sections.

If you add files under `.agents/instructions/`, list them in `.agents/README.md` with when to
read them. Never add `active-context.md` or `progress.md`.

## 3. Fill the docs

Replace the template notes in the numbered sections that apply:

- `docs/01-concepts/`: `overview.md`, `requirements.md`, `domain-glossary.md`, `roadmap.md`.
- `docs/02-guides/`: local development and the first real how-to; keep
  [`working-with-orca.md`](../../docs/02-guides/working-with-orca.md).
- `docs/03-reference/`: [`environment.md`](../../docs/03-reference/environment.md) and any
  schemas/CLI/API references; update `.env.example`.
- `docs/04-architecture/`: [`overview.md`](../../docs/04-architecture/overview.md) and the ADR
  log when decisions exist.
- `docs/05-operations/`: deployment, security, observability — delete the section if it stays
  irrelevant to the project.

Keep `docs/README.md` and section READMEs in sync with what exists. Delete sections that do not
apply instead of leaving empty placeholders.

## 4. Pick a README profile and write the landing page

Pick one profile from [`templates/readme/`](../../templates/readme/application.md)
(`application`, `library`, `infra`, or `monorepo`), copy its structure into `README.md`, and pass
the 30-second test in `.cursor/rules/readme.mdc`:
what this is, who it is for, how to get a first result, where to go next.

Keep `AGENTS.md` as the short agent entry point; it should not duplicate the README.

## 5. Wire checks: `scripts/verify.sh`, stop hook, CI

1. Replace the placeholder in [`scripts/verify.sh`](../../scripts/verify.sh) with the real checks,
   fastest and most fundamental first (for example: format check, typecheck, lint, test). It must
   exit non-zero on any failure and match CI.
2. Update [`scripts/README.md`](../../scripts/README.md) if you add helper scripts.
3. Update `.github/workflows/ci.yml`: add the stack setup steps and keep both
   `node scripts/check-links.mjs` and `bash scripts/verify.sh`.
4. Check `.cursor/hooks/verify-on-stop.mjs`: it watches all non-markdown files outside `docs/`,
   `.agents/`, `.planning/`, `.github/`, and `.git/`. Add generated output directories to
   `IGNORED_PREFIXES` if they should not trigger the stop hook.
5. Update the commands in `.agents/instructions/tech-stack.md` and, if you added checks outside
   `scripts/verify.sh`, in [`verify-change`](../skills/verify-change/SKILL.md).
6. Run:

   ```bash
   node scripts/check-links.mjs
   bash scripts/verify.sh
   ```

## 6. Fill GSD planning

- `.planning/PROJECT.md`: What This Is, Core Value, Requirements (Validated / Active / Out of
  Scope), Context, Constraints, Key Decisions.
- `.planning/config.json`: set `project_code`, workstream/phase branch preferences, and keep
  `graphify.enabled` true when the graph is used.
- Run the GSD codebase mapping command when available (`/gsd-map-codebase`) or fill
  `.planning/codebase/` yourself: `ARCHITECTURE.md`, `CONCERNS.md`, `CONVENTIONS.md`,
  `INTEGRATIONS.md`, `STACK.md`, `STRUCTURE.md`, `TESTING.md`.
- Update `.planning/workstreams/README.md` when a first workstream starts.

## 7. Remove placeholders, verify, commit

1. Search for leftovers:

   ```bash
   rg -n "TBD|Template status|<Project Name>|TODO" .
   ```

   Resolve each one or leave it only where it is intentionally tracked as an open question.
2. Run `node scripts/check-links.mjs` and `bash scripts/verify.sh`.
3. Commit in logical chunks, for example:

   ```bash
   docs(agents): fill the project memory bank
   docs: bootstrap project documentation
   build(ci): wire project checks into verify.sh and CI
   ```

4. Report what was chosen, what is wired, and what remains open.

## Done when

- Memory bank, docs, README, and `.planning/PROJECT.md` describe the real project.
- `scripts/verify.sh` runs real checks and matches CI.
- `node scripts/check-links.mjs` and `bash scripts/verify.sh` are green.
- No unexplained template placeholder remains.
