# Exam Intelligence Toolkit

A free, local-first, dependency-free toolkit for civil services and other competitive examination candidates. This independent early-stage project is not affiliated with any examination commission.

## Quick start

1. Download the repository and open `index.html` in a modern browser. No account, server, AI subscription or API key is needed.
2. Use **Load original sample data** or import `demo-backup.json` to explore. Import replaces existing records; back up first.
3. Enter your own question results and review the subject analytics.
4. Record specific forecast targets before an exam, export a snapshot, and audit results afterwards.

## Features

- Configurable negative-marking scores, accuracy, skipped count and attempt rate.
- Searchable, user-entered question bank with evidence locators and editable results.
- Subject analytics: attempted accuracy excludes skipped and unattempted items.
- Suggested review intervals of 1, 3, 7, 14 and 30 days, with due/upcoming/completed filters.
- Timestamped local forecasts and outcome audit (direct/partial/miss/unscorable). Pending and unscorable records are excluded from the direct-hit rate.
- Forecast snapshots with SHA-256 integrity checks and a command-line verifier.
- Validated JSON backup import and export. No tracking or network requests in the app.

## Forecast methodology

Keep each target specific enough to answer a question, cite the source locator, and freeze it before the exam. Export the pending targets as a snapshot; record outcomes only after reading the actual paper. A direct hit must enable the correct answer; partial overlap merely identifies the general topic. Do not treat pending or unscorable records as misses.

For the digest, use a browser with Web Crypto support (for example localhost or HTTPS). Verify downloaded snapshots with:

```sh
node verify-snapshot.cjs forecast-snapshot.json
```

A matching digest verifies the snapshot content, not its date or author. Store an independently timestamped copy when conducting a formal prospective audit.

## Tests

Node.js 22+ recommended; no packages required.

```sh
node test.cjs
```

The test suite exercises scoring, dates, validation, analytics, revision filtering and forecast integrity. The repository includes a GitHub Actions workflow for public-repository CI.

## Limitations and privacy

Contains only original illustrative data, not a PYQ archive. Presets are examples; verify current official exam instructions. Forecasts are entered by users, not generated automatically, and no accuracy, adoption or exam-success claims are made. Local storage may be lost or accessible to others using the same browser profile. Back up locally and avoid sensitive data.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and [CHANGELOG.md](CHANGELOG.md). Small, meaningful contributions and independent testing are welcome.

## License

MIT. See [LICENSE](LICENSE).
