#!/usr/bin/env bash
# Single entrypoint for every local check used by:
#   - .cursor/hooks/verify-on-stop.mjs (stop hook)
#   - .github/workflows/ci.yml
#   - .agents/skills/verify-change/SKILL.md
#
# During stack bootstrap (.agents/workflows/stack-bootstrap.md), replace the placeholder below
# with the real checks, fastest and most fundamental first:
# for example format check -> typecheck -> lint -> test.
set -euo pipefail

cd "$(dirname "$0")/.."

echo "verify: no checks configured yet."
echo "verify: fill scripts/verify.sh during stack bootstrap (see .agents/workflows/stack-bootstrap.md)."
