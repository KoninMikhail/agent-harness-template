# Deployment

> **Template status:** fill when a deploy target exists.

## Environments

| Environment | Purpose | Where it runs | Config source |
| --- | --- | --- | --- |
| local | Development | TBD | `.env` |
| production | Users | TBD | secret manager / platform config |

## Deploy

`<Step-by-step deploy commands and prerequisites.>`

## Rollback

`<How to return to the previous working version and how to verify it.>`

## Configuration

Reference: [../03-reference/environment.md](../03-reference/environment.md). Never commit real
values.

## Verification after deploy

- [ ] Health check or smoke command passes.
- [ ] Logs show no startup config errors.
- [ ] Critical user flow works.
