# Agent Harness Template

Stack-agnostic starting point for a new repository with the same agent harness as
[Mira](https://github.com/KoninMikhail/Mira): memory bank, Cursor rules, roles, skills,
workflows, a stop hook, a numbered docs tree, and GSD planning.

The harness is pre-wired and the application stack is intentionally left open. Fill the
stack-specific facts during bootstrap:
[`.agents/workflows/stack-bootstrap.md`](.agents/workflows/stack-bootstrap.md).

## Quick start

1. Click **Use this template → Create a new repository** (or run
   `gh repo create <name> --template KoninMikhail/agent-harness-template --clone`).
2. Read [`docs/00-onboarding/README.md`](docs/00-onboarding/README.md).
3. Ask the agent to **bootstrap this repository**, or follow
   [`.agents/workflows/stack-bootstrap.md`](.agents/workflows/stack-bootstrap.md).
4. Fill the placeholders in `.agents/instructions/`, `docs/`, `.planning/PROJECT.md`,
   `README.md`, and `scripts/verify.sh`.
5. Run:

   ```bash
   node scripts/check-links.mjs
   bash scripts/verify.sh
   ```

## What is inside

| Layer | Path | Purpose |
| --- | --- | --- |
| Agent entry point | [`AGENTS.md`](AGENTS.md) | Mandatory reading, rules, skills, workflows |
| Memory bank | [`.agents/instructions/`](.agents/instructions/project-brief.md) | Compressed project snapshot for agents |
| Roles | [`.agents/agents/`](.agents/agents/architect.md) | `architect`, `development`, `testing` |
| Skills | [`.agents/skills/`](.agents/README.md#skills) | Repeatable procedures for agent tasks |
| Workflows | [`.agents/workflows/`](.agents/workflows/README.md) | Task ordering for features, bugs, sync, bootstrap |
| Cursor rules | [`.cursor/rules/`](.cursor/rules/workflows.mdc) | Always-on and file-scoped rules |
| Checks hook | [`.cursor/hooks.json`](.cursor/hooks.json) | Runs `scripts/verify.sh` when a turn ends with unchecked code changes |
| Documentation | [`docs/README.md`](docs/README.md) | Numbered sections `00`–`05`, ADR log, guides |
| Planning | [`.planning/PROJECT.md`](.planning/PROJECT.md) | GSD planning scaffold: project brief, config, workstreams |
| README templates | [`templates/readme/`](templates/readme/application.md) | Starter profiles: application, library, infra, monorepo |
| Scripts | [`scripts/README.md`](scripts/README.md) | `verify.sh` entrypoint and docs link checker |
| CI | [`.github/workflows/ci.yml`](.github/workflows/ci.yml) | Docs link check and `scripts/verify.sh` |

## Where next

| Topic | Where |
| --- | --- |
| First steps in a new repository | [`docs/00-onboarding/README.md`](docs/00-onboarding/README.md) |
| Documentation map | [`docs/README.md`](docs/README.md) |
| Agent instructions | [`AGENTS.md`](AGENTS.md) |
| Bootstrap the stack | [`.agents/workflows/stack-bootstrap.md`](.agents/workflows/stack-bootstrap.md) |
| Working with Orca | [`docs/02-guides/working-with-orca.md`](docs/02-guides/working-with-orca.md) |
| Architecture decisions | [`docs/04-architecture/adr/README.md`](docs/04-architecture/adr/README.md) |
| Contributing | [`CONTRIBUTING.md`](CONTRIBUTING.md) |

## Repository structure

```text
.
├── .agents/       memory bank, roles, skills, workflows
├── .cursor/       Cursor rules and stop hook
├── .github/       CI and Dependabot
├── .planning/     GSD planning scaffold
├── docs/          numbered project documentation (00–05)
├── scripts/       verify entrypoint and docs utilities
├── templates/     README profile starters
├── AGENTS.md      agent entry point
└── README.md      this page
```

## Harness requirements

The application stack is not fixed by this template. The harness tooling itself uses:

- **Git** — required.
- **Node.js ≥ 20** — only for `scripts/check-links.mjs` and `.cursor/hooks/verify-on-stop.mjs`.
  The application stack can be anything.
- **Cursor CLI or Cursor IDE** — reads `.cursor/rules/`, `.agents/skills/`, and `AGENTS.md`.
- **Orca** — optional, for visible parallel workers and tracked workspaces; see
  [`docs/02-guides/working-with-orca.md`](docs/02-guides/working-with-orca.md).

## Contributing

Commits follow Conventional Commits. Run `bash scripts/verify.sh` before every commit and keep
the docs and memory bank in sync with the code. Details: [`CONTRIBUTING.md`](CONTRIBUTING.md).

## License

MIT — see [`LICENSE`](LICENSE).
