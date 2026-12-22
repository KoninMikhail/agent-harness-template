# scripts/

Repository-level tooling shared by the harness, the Cursor stop hook, and CI.

| Script | What it does |
| --- | --- |
| [`verify.sh`](verify.sh) | Single entrypoint for all project checks. The stop hook, CI, and `verify-change` call it. |
| [`check-links.mjs`](check-links.mjs) | Verifies relative markdown links in `.md` and `.mdc` files. |

## `scripts/verify.sh`

In the fresh template it prints a placeholder and exits 0. During
[stack bootstrap](../.agents/workflows/stack-bootstrap.md), replace its body with the real checks,
fastest and most fundamental first — for example format check, typecheck, lint, test.

Rules:

- It must exit non-zero on any failure.
- It must run the same checks locally and in CI.
- It must not need network access or real credentials.
- Keep the underlying commands documented in
  [`.agents/instructions/tech-stack.md`](../.agents/instructions/tech-stack.md).

## `scripts/check-links.mjs`

Requires Node.js ≥ 20. Run from the repository root:

```bash
node scripts/check-links.mjs
```

It skips fenced code blocks, external URLs, anchors, absolute links, and placeholder targets
(`…`, `<path>`), and fails with a list when a relative link points to a missing file or directory.
`templates/readme/` is skipped because those starters are copied to the repository root and use
root-relative links.

## Adding scripts

Put repo-level automation here and document it in this table. Application build/deploy scripts
belong with the application stack once it is chosen.
