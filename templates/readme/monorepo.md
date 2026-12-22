# <Workspace Name>

<1–2 sentences: what this workspace contains and who uses it.>

## Packages

| Package | Path | What it does | Start here |
| --- | --- | --- | --- |
| <name> | `packages/<name>/` | <...> | <README or guide> |
| <name> | `apps/<name>/` | <...> | <README or guide> |

## Quick start

```bash
<install workspace dependencies>
<run one app or test one package>
```

## Where next

| Topic | Where |
| --- | --- |
| First run | [docs/00-onboarding/README.md](docs/00-onboarding/README.md) |
| Local development | [docs/02-guides/local-development.md](docs/02-guides/local-development.md) |
| Reference | [docs/03-reference/README.md](docs/03-reference/README.md) |
| Architecture | [docs/04-architecture/README.md](docs/04-architecture/README.md) |
| Agent instructions | [AGENTS.md](AGENTS.md) |

## Repository structure

```text
apps/       runnable applications
packages/   shared packages
docs/       numbered documentation
scripts/    checks and utilities
.agents/    agent memory bank, roles, skills, workflows
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Run `node scripts/check-links.mjs` and
`bash scripts/verify.sh` before committing.
