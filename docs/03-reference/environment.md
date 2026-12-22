# Environment variables

> **Template status:** replace the example row with the real variables during stack bootstrap.
> Every variable listed in `.env.example` must appear here.

| Variable | Required | Default | Read by | Purpose |
| --- | --- | --- | --- | --- |
| `APP_ENV` | no | `development` | app config layer (TBD) | Local runtime mode example; replace with real settings |

## Rules

- Read environment variables only in the config layer; validate them at startup and fail with a
  message that names the invalid variable.
- Document secrets without their values; never commit `.env` or credentials.
- Keep this table and [`.env.example`](../../.env.example) in sync in the same commit.

## Related

- [Add config field skill](../../.agents/skills/add-config-field/SKILL.md)
- [Local development](../02-guides/local-development.md)
