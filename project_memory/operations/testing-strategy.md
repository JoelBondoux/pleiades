# Testing strategy

## Active evidence

- **Unit/integration:** Node's test runner imports the production worker and
  verifies status, metadata, core content, disclosure copy, and removal of the
  starter surface.
- **Continuous:** GitHub Actions runs lint and the complete production-build
  test on `main`, `develop`, and pull requests.
- **Security testing:** repository review checks the no-database, no-secret,
  local-form boundary.
- **Exploratory:** the release checklist covers keyboard, star selection,
  observing modes, form confirmation, mobile layout, and reduced motion.

## Beta evidence gap

Visual regression is intentionally disabled until the first desktop and mobile
baselines are approved. That gap is tracked as scheduled technical debt and a
beta roadmap item.
