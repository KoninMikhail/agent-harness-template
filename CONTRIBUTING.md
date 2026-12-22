# Contributing

## Before you start

1. Read [`README.md`](README.md) and [`AGENTS.md`](AGENTS.md).
2. Read the memory bank entry point: [`.agents/README.md`](.agents/README.md).
3. Read [`docs/00-onboarding/README.md`](docs/00-onboarding/README.md) for local setup.

## Making a change

1. Pick the matching workflow in [`.agents/workflows/README.md`](.agents/workflows/README.md).
2. Keep changes small, reviewable, and focused on one intent.
3. Add or update tests for behavior changes.
4. Run the project checks:

   ```bash
   node scripts/check-links.mjs
   bash scripts/verify.sh
   ```

5. Update the docs and `.agents/instructions/` when behavior, structure, stack, or a stable
   pattern changes.

## Commits

- Format: Conventional Commits, English, imperative subject.
- Stage explicit paths only; never `git add -A` or `git add .`.
- Keep each commit green and logically complete.
- Do not push, amend pushed commits, or force-push without a request.

Full procedure: [`.agents/skills/commit-messages/SKILL.md`](.agents/skills/commit-messages/SKILL.md).

## Pull requests

- Explain what changed, why, and how it was verified.
- Link the relevant issue or design note.
- List anything intentionally left open, skipped, or risky.
- Update the changelog only when the repository starts versioning releases.

## Reporting security issues

Do not open a public issue for vulnerabilities. Follow [`SECURITY.md`](SECURITY.md).
