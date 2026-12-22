# 03 — Reference

Facts from the code: environment variables, contracts, schemas, CLI, external APIs. Minimal prose.

> **Template status:** add reference pages as the stack and public interfaces appear.

## Files in this section

| File | Contents |
| --- | --- |
| [environment.md](./environment.md) | Environment variables (required / optional), defaults, readers |

## Adding a reference page

Reference pages are for facts, not tutorials or rationale. Put "how to" steps in
[`02-guides`](../02-guides/README.md) and "why" in [`04-architecture`](../04-architecture/README.md).

## Related sections

| Topic | Path |
| --- | --- |
| Product overview | [../01-concepts/overview.md](../01-concepts/overview.md) |
| Domain glossary | [../01-concepts/domain-glossary.md](../01-concepts/domain-glossary.md) |
| Guidelines and bootstrap | [../02-guides/README.md](../02-guides/README.md) |
| Architecture | [../04-architecture/overview.md](../04-architecture/overview.md) |
| ADR | [../04-architecture/adr/README.md](../04-architecture/adr/README.md) |
| Security | [../05-operations/security.md](../05-operations/security.md) |

## Sources

| Area | Path in the repo |
| --- | --- |
| Environment template | `.env.example` |
| Config layer | TBD at stack bootstrap |
| Scripts and checks | `scripts/verify.sh`, `scripts/README.md` |
