# Exam Intelligence Toolkit

A free, local-first, dependency-free toolkit for civil services and other competitive examination candidates. This is an independent early-stage project, not affiliated with examination commissions.

## Run
Open `index.html` in any modern browser; no server, login, AI subscription or API key is required. Data stays in the browser's local storage; use JSON export to back it up.

## Features
- Configurable negative-marking scores, accuracy, skipped count and attempt rate.
- Searchable, user-entered question bank with subject, year, evidence locator and result.
- Revision dates at +1, +3, +7, +14 and +30 days.
- Timestamped local forecast records and post-exam outcome audit (direct/partial/miss/unscorable); pending and unscorable excluded from the rate.
- Validated backup import and export.

## Limitations
This is an initial release. It includes original illustrative data, not a distributed PYQ archive. Presets are examples; verify current official exam instructions. Local timestamps are not tamper-proof. Forecast targets are not generated automatically and no accuracy claim is made. Browser storage can be lost or unavailable.

## Test
Node.js 18+ (no packages needed): `node test.cjs`.

## Contribute
Report bugs with reproducible steps, propose improvements through issues, and submit small pull requests with tests. Do not upload copyrighted question banks, personal study records, or confidential exam material. Source locators should reference authorized public sources.

## License
MIT. See LICENSE.
