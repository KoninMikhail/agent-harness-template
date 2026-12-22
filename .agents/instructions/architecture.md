# Architecture

Full version: [`docs/04-architecture/overview.md`](../../docs/04-architecture/overview.md).
Decisions: [`docs/04-architecture/adr/README.md`](../../docs/04-architecture/adr/README.md).

> **Template status:** the stack and layers are not chosen yet. During stack bootstrap replace
> the TBD sections with the real invariants and link the full design page.

## Layers and dependency rule

TBD. Record the layers, what each may import, and where new code goes. Keep the dependency rule
short enough that a reviewer can check it in a diff.

## Processes and entrypoints

TBD. Record each runnable process, its responsibility, and where its composition root lives.

## Main flows

TBD. One short list per critical flow, with a link to the matching `docs/04-architecture/` page.

## Where new code goes

- Domain decisions / policy: TBD
- External systems: TBD — a port/interface plus a thin adapter
- Wiring / composition root: TBD
- Tests: TBD
- Docs: `docs/NN-*/`; memory-bank digests: `.agents/instructions/`

## Invariants

- Config is read only in the config layer, validated at startup, and passed down as typed values.
- External I/O sits behind a seam that tests can replace with a fake.
- Secrets never appear in logs, fixtures, or committed files.
- Task status lives in chat or the PR, never in `.agents/` or `docs/`.
- Dependencies point inward; wiring lives only in composition roots.

## Principles

- Test core logic without the network or real services.
- Prefer the smallest change that satisfies the design.
- Reject speculative abstractions and options nobody asked for.
