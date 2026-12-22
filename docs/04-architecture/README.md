# 04 — Architecture

This section describes the **system design**: layers, data flows, processes, and decisions. The
documents reflect the **current implementation**; decisions and their rationale live in the ADR
log.

> **Template status:** fill during
> [stack bootstrap](../../.agents/workflows/stack-bootstrap.md). The layer skeleton in
> [overview.md](./overview.md) is a starting point, not a chosen design.

## Where to start

1. [overview.md](./overview.md) — layers, component map, dependency rule, processes, mapping onto
   the directories.
2. [adr/README.md](./adr/README.md) — why the architecture looks this way.

Add a page per significant flow or subsystem as the code appears.

## Architecture decisions (ADR)

The decision log starts empty; the first record is `001`. See
[adr/README.md](./adr/README.md).

## Related sections

| Topic | Where |
| --- | --- |
| Product and terms | [../01-concepts/overview.md](../01-concepts/overview.md), [../01-concepts/domain-glossary.md](../01-concepts/domain-glossary.md) |
| Roadmap | [../01-concepts/roadmap.md](../01-concepts/roadmap.md) |
| Reference | [../03-reference/README.md](../03-reference/README.md) |
| Deploy, security | [../05-operations/deployment.md](../05-operations/deployment.md), [../05-operations/security.md](../05-operations/security.md) |
