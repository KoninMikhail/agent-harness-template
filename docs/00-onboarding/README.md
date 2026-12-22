# Quick start

**Agent Harness Template** is a stack-agnostic repository starter with the Mira-style agent
harness: memory bank, Cursor rules, roles, skills, workflows, checks hook, numbered docs, and GSD
planning. More about the template — [README](../../README.md).

---

## Prerequisites

| Component | Version / note |
| --- | --- |
| **Git** | Required |
| **Node.js** | **≥ 20** — only for `scripts/check-links.mjs` and `.cursor/hooks/verify-on-stop.mjs` |
| **Cursor CLI / Cursor IDE** | Optional — reads `.cursor/rules/`, `.agents/skills/`, `AGENTS.md` |
| **Orca** | Optional — visible workers/terminals, see [working-with-orca](../02-guides/working-with-orca.md) |

The application stack is chosen separately during
[stack bootstrap](../../.agents/workflows/stack-bootstrap.md).

---

## Create a repository

Use this template from the GitHub page (**Use this template → Create a new repository**) or:

```bash
gh repo create my-project --template KoninMikhail/agent-harness-template --clone
cd my-project
```

If you copied the folder manually, initialize git yourself:

```bash
git init -b main
```

---

## First run

```bash
node scripts/check-links.mjs
bash scripts/verify.sh
```

Both must pass. `scripts/verify.sh` is a placeholder until the stack is chosen and the bootstrap
workflow fills it with real checks.

---

## Bootstrap the project

1. Read [`AGENTS.md`](../../AGENTS.md) and [`.agents/README.md`](../../.agents/README.md).
2. Ask the agent to **bootstrap this repository**, or follow
   [`.agents/workflows/stack-bootstrap.md`](../../.agents/workflows/stack-bootstrap.md).
3. Fill `.agents/instructions/`, `docs/`, `.planning/PROJECT.md`, `README.md`, and
   `scripts/verify.sh` with the real stack facts.
4. Re-run the link check and `scripts/verify.sh`.

---

## Harness commands

```bash
node scripts/check-links.mjs   # verify relative links in markdown
bash scripts/verify.sh         # single project check entrypoint (filled at bootstrap)
```

The stop hook (`.cursor/hooks/verify-on-stop.mjs`) and CI
(`.github/workflows/ci.yml`) both run these checks.

---

## Where to look next

| Topic | Where |
| --- | --- |
| Template overview | [README](../../README.md) |
| Agent instructions | [AGENTS.md](../../AGENTS.md) |
| Memory bank | [.agents/README.md](../../.agents/README.md) |
| Stack bootstrap workflow | [.agents/workflows/stack-bootstrap.md](../../.agents/workflows/stack-bootstrap.md) |
| Local development | [02-guides/local-development.md](../02-guides/local-development.md) |
| Working with Orca | [02-guides/working-with-orca.md](../02-guides/working-with-orca.md) |
| Environment reference | [03-reference/environment.md](../03-reference/environment.md) |
| Architecture | [04-architecture/overview.md](../04-architecture/overview.md) |
| Decisions | [04-architecture/adr/README.md](../04-architecture/adr/README.md) |
| Project planning | [.planning/PROJECT.md](../../.planning/PROJECT.md) |
