# Operations

This section covers **deployment**, security, observability, and production access. Fill it when
the project has a runnable artifact or a deployed environment; delete the section if it never
applies.

> **Template status:** fill during stack bootstrap or when the first deploy target appears.

## Contents

| Document | About |
| --- | --- |
| [deployment.md](./deployment.md) | Environments, deploy steps, rollback, configuration |
| [security.md](./security.md) | Secrets, access, threat notes, reporting |

## Quick links

| Topic | Document |
| --- | --- |
| First local run | [00-onboarding](../00-onboarding/README.md) |
| Environment variables | [environment.md](../03-reference/environment.md) |
| Architecture and layers | [overview.md](../04-architecture/overview.md) |
| Roadmap | [roadmap.md](../01-concepts/roadmap.md) |

## Pre-production checklist

1. Secrets live in a secret manager or environment, never in git or issue trackers.
2. Least-privilege credentials for every external service.
3. CI runs `node scripts/check-links.mjs` and `bash scripts/verify.sh`.
4. Logs are collected and redact secrets and sensitive payloads.
5. A backup and restore or rollback path is written down for stateful components.
6. Monitoring and alerting exist for the critical path.
