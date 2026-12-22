# Security

> **Template status:** fill during stack bootstrap; keep [`SECURITY.md`](../../SECURITY.md) as the
> public reporting entry point.

## Secrets

- Never commit `.env`, keys, tokens, certificates, or internal credentials.
- Keep real values in a secret manager or local `.env`; commit only `.env.example`.
- Logs and error messages must not include secrets or sensitive payloads.

## Access and permissions

`<Who or what can access the system, with what minimum permissions.>`

## External services and egress

`<Which external systems the project talks to and what data leaves the boundary.>`

## Reporting a vulnerability

Follow [`SECURITY.md`](../../SECURITY.md): report privately via GitHub Security Advisories, not a
public issue.

## Related

- [Deployment](./deployment.md)
- [Environment reference](../03-reference/environment.md)
