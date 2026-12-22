# Security Policy

## Reporting a vulnerability

Report suspected vulnerabilities privately through this repository's GitHub Security
Advisories (**Security → Report a vulnerability**). Do not open a public issue, pull
request, or discussion with exploit details.

Please include:

- the affected area and version or commit;
- reproduction steps or a proof of concept;
- impact and any known mitigations;
- a way to contact you for follow-up.

## Handling secrets

- Never commit `.env`, keys, tokens, certificates, or internal credentials.
- Keep real values in a secret manager or local `.env`; commit only `.env.example`.
- Rotate any credential that accidentally reached git history; removing the commit is not
  enough once the repository is shared.

## Scope

This policy covers the code and configuration in this repository. Third-party dependencies
should be reported to their maintainers as well.
