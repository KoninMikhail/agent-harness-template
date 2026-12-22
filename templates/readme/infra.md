# <Infra Project Name>

<1–2 sentences: what infrastructure this repo manages and for whom.>

## Prerequisites

- <CLI tools and versions>
- <access or credentials model>

## Quick start

```bash
<clone / configure / plan or dry-run command>
<apply / deploy command>
```

## Environments

| Environment | Purpose | Where it runs | Config source |
| --- | --- | --- | --- |
| local | <...> | <...> | `.env` |
| production | <...> | <...> | <secret manager> |

## Where next

| Topic | Where |
| --- | --- |
| First run | [docs/00-onboarding/README.md](docs/00-onboarding/README.md) |
| Deploy and operations | [docs/05-operations/README.md](docs/05-operations/README.md) |
| Security | [docs/05-operations/security.md](docs/05-operations/security.md) |
| Reference | [docs/03-reference/README.md](docs/03-reference/README.md) |
| Agent instructions | [AGENTS.md](AGENTS.md) |

## Repository structure

```text
infra/     infrastructure definitions
docs/      numbered documentation
scripts/   checks and utilities
.agents/   agent memory bank, roles, skills, workflows
```

## Ownership and contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Never commit secrets or production state.
