# Elevanta Global Press

A static GitHub Pages website for the Elevanta Global Press catalogue.

## Security

This site is static: it has no server-side code, user accounts, payment
processing, or data-submission forms. Do not collect credentials or sensitive
personal information on this site without first introducing an appropriately
secured backend and privacy controls.

The home page uses a restrictive Content Security Policy and an external
same-origin script. GitHub Pages does not let this repository configure
arbitrary HTTP response headers, so response-header controls such as
`Strict-Transport-Security`, `X-Content-Type-Options`, and
`Permissions-Policy` must be handled by the hosting provider or a reverse
proxy.

GitHub Actions dependencies are pinned to commit SHAs, Dependabot checks for
workflow updates, and CodeQL scans JavaScript and workflow code. In repository
settings, enable private vulnerability reporting, Dependabot alerts, and
secret scanning where available. Protect `main` by requiring changes through
pull requests and passing CodeQL checks, while limiting Actions permissions to
the minimum needed.

See [SECURITY.md](SECURITY.md) for private vulnerability reporting.
