# Elevanta Global Press

A static GitHub Pages website for the Elevanta Global Press catalogue.

## Security

This site is static and has no server-side code or user accounts. Checkout
buttons redirect to Stripe-hosted Payment Links; the site never handles card
details or stores Stripe secret keys. Paid download delivery must use a
separate protected fulfillment service, not public book-file URLs.

To enable a Buy button, create a Stripe Payment Link for that book and
currency, then paste its public `https://buy.stripe.com/...` URL into the
matching empty entry in `checkout-links.js`. Configure all six links (three
books in KES and USD) with the corresponding prices. Buttons stay disabled if
a link is missing or is not a Stripe-hosted HTTPS link. Never put secret API
keys in this repository.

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
