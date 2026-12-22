---
name: add-config-field
description: >-
  Adds a new environment variable or configuration field with validation, defaults, tests, and
  docs kept in sync. Use when a change needs a new setting, env var, or changes the meaning or
  default of an existing one.
---

# Add a config field

Config in this repository is typed and fails at startup: a bad value stops the process before it
serves anything. Every new setting follows that rule.

> The exact file layout depends on the stack. During stack bootstrap, record the config layer and
> parser entry point in `.agents/instructions/codebase-map.md` and update this skill if needed.

## 0. Pick the kind

| The setting… | Kind | Owner |
| --- | --- | --- |
| differs per deployment (URLs, tokens, ports, concurrency) | env var | config layer (`src/config/` or stack equivalent) |
| differs per project/tenant | project policy/config file | policy/config parser |
| changes only what the model/agent is told or its budget | prompt/harness config | prompt/harness directory, not this skill |

Stop-gate items ([`autonomous-task`](../autonomous-task/SKILL.md) §3): removing or renaming a
variable breaks operators' configs; a breaking config change needs the user's decision.

## 1. Env var / config field

Follow the config conventions in
[`instructions/conventions.md`](../../instructions/conventions.md) §2:

- Read the raw value in the dedicated config layer only.
- Parse/validate it with a helper that throws a typed error naming the variable and the allowed
  values, so a bad value fails at startup.
- Put the parsed value in a frozen/typed config object passed down to adapters/domain code.
- Provide a safe default when appropriate; make required variables fail loudly when missing.
- Secrets take a `_FILE` or secret-manager variant when the stack supports it; never log values.

## 2. Tests

| Kind | Cases |
| --- | --- |
| parser | default for empty/missing (if optional), valid value, invalid value → error with the variable name, missing required |
| consumers | the typed config value reaches the code that uses it; no raw environment read outside the config layer |

Never mutate process environment in tests; parse plain strings or inject an env object.

## 3. Docs and samples

| Kind | Update |
| --- | --- |
| env var | `.env.example`; `docs/03-reference/environment.md` (purpose, default, where read, required/optional) |
| config field | the matching reference doc in `docs/03-reference/` |
| either | `.agents/instructions/tech-stack.md` → Environment, only if common enough to list there |

## 4. Finish

Run [`verify-change`](../verify-change/SKILL.md), then commit as `feat(config): …` (or the owning
scope) with the new setting and its default in the body.
