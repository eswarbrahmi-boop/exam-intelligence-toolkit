# Contributing

This project welcomes focused improvements that make exam-preparation tools accessible without subscriptions. No paid dependencies or accounts are required for local development.

1. Open an issue describing the observed problem, expected result, and reproduction steps.
2. Fork this repository and create a descriptive branch.
3. Edit the app and add a regression test to `test.cjs`.
4. Run `node test.cjs` with Node.js 22 or newer and manually check the affected browser flow.
5. Submit a pull request explaining what changed and how it was verified.

## Project conventions

- Preserve backwards compatibility with existing JSON backups.
- Use textContent rather than injecting user-provided HTML.
- Keep the app offline-capable and dependency-free; avoid tracking or paid APIs.
- Use original illustrative examples; do not commit private study records, unauthorized exam materials, or leaked questions.
- Do not claim a prediction is accurate without a frozen prospective test and transparent denominator.

## Possible contributions

- Keyboard and screen-reader testing in the revision planner.
- Telugu or Hindi localization with accessible labels.
- More original worked examples for different marking schemes.
- Browser integration tests for backup and restore.
- Export formats interoperable with other open-source study tools.

Please keep discussion respectful, constructive and evidence-based.
