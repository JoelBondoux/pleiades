# Development workflow

Pleiades uses a solo workflow with visible quality gates.

- `develop` is the integration branch.
- `main` is the protected release branch.
- Branch names use `type-issue-slug`.
- Pull requests need acceptance criteria, a reviewed diff, and passing Project
  checks.
- A release also needs a changelog, matching version, accessibility evidence,
  and truthful public claims.

AtlasMind agents observe and advise. No workflow stage silently publishes,
deletes, or changes external state.
