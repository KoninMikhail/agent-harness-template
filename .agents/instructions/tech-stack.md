# Tech stack

> **Template status:** the stack is not chosen yet. Fill this file during
> [`.agents/workflows/stack-bootstrap.md`](../workflows/stack-bootstrap.md).

## Stack

- **Language(s):** TBD
- **Runtime:** TBD
- **Package manager:** TBD
- **Framework(s):** TBD
- **Storage / queue:** TBD
- **External services:** TBD
- **Testing:** TBD
- **Formatting / linting / typechecking:** TBD

## Commands

`scripts/verify.sh` is the single local and CI entrypoint. It must run the same checks as CI.
Once the stack is chosen, document the underlying commands here and keep the script in sync.

```bash
node scripts/check-links.mjs   # documentation links (always available)
bash scripts/verify.sh         # project checks (fill during stack bootstrap)
```

Recommended minimum before every commit: `bash scripts/verify.sh` + `node scripts/check-links.mjs`.
`scripts/verify.sh` is also what the Cursor stop hook and GitHub Actions run.

## Environment

- Template: [`.env.example`](../../.env.example)
- Reference: [`docs/03-reference/environment.md`](../../docs/03-reference/environment.md)
- Config is typed and fails at startup once the stack is chosen: a bad value must stop the
  process before it serves anything.

## Images / deploy / release

TBD — fill when the project has a runnable artifact. Record the deploy target in
[`docs/05-operations/deployment.md`](../../docs/05-operations/deployment.md).

## Harness tooling

- **Cursor CLI / IDE:** reads `AGENTS.md`, `.cursor/rules/`, `.agents/skills/`.
- **Node.js ≥ 20:** required only for `scripts/check-links.mjs` and
  `.cursor/hooks/verify-on-stop.mjs`; the application stack can be anything.
- **Orca (optional):** manages workspaces, terminals, agents, and visible workers. Skills
  `orca-cli` and `orchestration` describe the version-matched commands. Guide:
  [`docs/02-guides/working-with-orca.md`](../../docs/02-guides/working-with-orca.md).
- **graphify (optional):** code knowledge graph in `graphify-out/`; see
  `.cursor/rules/graphify.mdc`.
