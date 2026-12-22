# Architecture overview

> **Template status:** fill during stack bootstrap. Keep the memory-bank digest
> [`.agents/instructions/architecture.md`](../../.agents/instructions/architecture.md) short and
> link here for the full version.

## System context

`<Who uses the system, what external systems it talks to, and what crosses the boundary.>`

```mermaid
flowchart LR
    USER[User / caller] --> APP[Application]
    APP --> EXT[External services (TBD)]
```

## Layers

`<Fill the layers for the chosen stack. Example skeleton:>`

| Layer | Responsibility | May depend on |
| --- | --- | --- |
| Entrypoints / composition root | Wiring, process startup | all inner layers |
| Adapters | External I/O behind seams | domain interfaces |
| Domain / core | Decisions and behavior; no I/O | shared only |
| Shared | Domain-agnostic helpers | standard library / utilities |

## Dependency rule

`<State the rule in one sentence and where it is enforced (lint rule, review checklist).>`

## Processes and entrypoints

| Process | Responsibility |
| --- | --- |
| TBD | TBD |

## Main flows

Add a page per critical flow and link it here. For each flow, list the steps and the failure
paths that matter.

## Where new code goes

See [`.agents/instructions/codebase-map.md`](../../.agents/instructions/codebase-map.md).

## Related

- [Architecture decisions](./adr/README.md)
- [Memory-bank digest](../../.agents/instructions/architecture.md)
