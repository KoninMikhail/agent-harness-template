---
name: commit-messages
description: >-
  Writes and makes commits: Conventional Commits in English with the scopes used in this
  repository, explicit staging, and multi-line messages on Windows. Use whenever you commit, as
  required by .cursor/rules/auto-commit.mdc.
---

# Commit messages

When to commit: `.cursor/rules/auto-commit.mdc`. This skill is the source for how a commit is
written and made. If the rule and this skill disagree, follow this skill.

## Format

```text
type(scope): subject

Body: what changed and why, wrapped at ~72 columns.
Lists are fine for several related points.

BREAKING CHANGE: <only when consumers or operators must act>
```

- **English** only, even when older subjects in `git log` are Russian.
- **type:** `feat` | `fix` | `docs` | `style` | `refactor` | `perf` | `test` | `build` | `ci` |
  `chore` | `revert`.
- **subject:** imperative, lowercase start, no trailing period, header ≤ 100 characters.
- **breaking:** `type(scope)!:` plus a `BREAKING CHANGE:` footer. Used for breaking API/schema
  changes, removed env vars or config fields, or changed external behavior.
- **body:** required unless the subject says everything. Explain the why and any rollout order.

## Scopes

The template starts with these scopes; add stack scopes during stack bootstrap and keep this
table current.

| Area | Scope |
| --- | --- |
| `.agents/`, `.cursor/` | `agents` |
| `docs/` | `docs`, or the area: `adr`, `onboarding`, `reference` |
| `.planning/` | `planning` |
| `.github/`, CI | `ci` |
| `scripts/` | `scripts` |
| application code (add at bootstrap) | `<area>` — e.g. `core`, `api`, `ui`, `cli` |

Pick the narrowest scope that covers the whole commit. If a commit needs two unrelated scopes,
it is two commits.

## Staging

```bash
git status --short
git add <explicit paths you changed>
git diff --cached --stat
```

- Never `git add -A` / `git add .`: the tree may hold the user's uncommitted work.
- Never stage `.env*` (except `.env.example`), keys, tokens, generated output, or local logs.
- Run [`verify-change`](../verify-change/SKILL.md) before committing.

## Committing on Windows

PowerShell has no heredoc. For a multi-line message, write it to a temporary file with the file
tool, then:

```bash
git commit -F <path-to-message-file>
```

Delete the file afterwards. A one-line message can use `git commit -m "<subject>"`.

## Hooks and history

- A rejected commit: fix the cause and commit again. Never `--no-verify`. Never change git config.
- Never use an interactive wrapper (`git-cz`, `npm run commit`, and similar). Commit with `git commit`.
- Never `--amend` a pushed commit, never force-push, never push without a request.
- If a hook changes files after a successful commit, stage those files and `--amend` only when HEAD
  is not pushed. Otherwise make a new commit.
- Never bump versions, edit the changelog, tag, or publish. Do this only when the user asks.
