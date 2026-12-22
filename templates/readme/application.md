# <Project Name>

<1–2 sentences: what this service/app does and why it exists.>

## Quick start

```bash
git clone <repo-url>
cd <repo>
<install dependencies>
cp .env.example .env   # fill required values
<run the app or first command>
```

## Where next

| Topic | Where |
| --- | --- |
| First run and setup | [docs/00-onboarding/README.md](docs/00-onboarding/README.md) |
| Local development | [docs/02-guides/local-development.md](docs/02-guides/local-development.md) |
| Environment variables | [docs/03-reference/environment.md](docs/03-reference/environment.md) |
| Architecture and ADR | [docs/04-architecture/README.md](docs/04-architecture/README.md) |
| Agent instructions | [AGENTS.md](AGENTS.md) |

## Repository structure

```text
src/       application code
docs/      numbered documentation
scripts/   checks and utilities
.agents/   agent memory bank, roles, skills, workflows
.cursor/   Cursor rules and stop hook
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Run `node scripts/check-links.mjs` and
`bash scripts/verify.sh` before committing.
