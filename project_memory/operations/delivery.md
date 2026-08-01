# Delivery Pipeline

> Maintained by AtlasMind (Project Dashboard → Delivery). This is the human-readable
> mirror of `delivery.json`; edit either and the other is kept in sync from the dashboard.

A **stage** is one environment your software runs in. A **promotion** ("push") moves a
build from one stage to the next — safely, with a backup taken first and the listed
checks required to pass before anything changes.

## Stages

### 1. Local — `local`

VS Code and the local vinext server. All interaction state is disposable.

- **Branch:** — (working tree)
- **Hosting:** localhost
- **Config source:** — (location only — secret values stay in your secret store)
- **Data:** No application database
- **Backup before promotion:** not required

### 2. Private preview — `staging`

A hosted reviewer-only preview used for mobile, contrast, and recording rehearsal.

- **Branch:** `preview`
- **Hosting:** OpenAI Sites
- **Config source:** — (location only — secret values stay in your secret store)
- **Data:** No application database
- **Backup before promotion:** not required

### 3. Public demonstration — `production` 🔒 protected

The public Pleiades website and tagged GitHub source used in AtlasMind demonstrations.

- **Branch:** `main`
- **Hosting:** OpenAI Sites
- **Config source:** — (location only — secret values stay in your secret store)
- **Data:** No application database
- **Backup before promotion:** not required

## Promotions

### Local → Private preview

Every promotion runs the same guarded sequence:

1. **Preflight gate** — the required checks below must all pass, or the promotion aborts.
2. **Backup** — optional for this target.
3. **Promote** — the build is merged/tagged forward. AtlasMind never force-pushes.
4. **Verify** — the target is health-checked after deploy.

- **Required checks:** `Working tree clean`, `Compile/build passes`, `Lint passes`, `Rendered HTML tests pass`
- **Required CI status checks:** `Project checks`
- **Promotion mechanism:** direct merge/tag
- **Approval:** not required
- **Version bump required:** yes
- **Changelog entry required:** yes

### Private preview → Public demonstration

Every promotion runs the same guarded sequence:

1. **Preflight gate** — the required checks below must all pass, or the promotion aborts.
2. **Backup** — optional for this target.
3. **Promote via Pull Request** — open a PR into `main` (a protected branch); the required status checks must be green and the PR merged. AtlasMind never force-pushes or pushes directly.
4. **Verify** — the target is health-checked after deploy.

- **Required checks:** `Working tree clean`, `Compile/build passes`, `Lint passes`, `Rendered HTML tests pass`, `Mobile and accessibility evidence captured`, `Illustrative data label verified`
- **Required CI status checks:** `Project checks`
- **Promotion mechanism:** Pull Request into a protected branch
- **Approval:** a human must sign off before anything runs
- **Version bump required:** yes
- **Changelog entry required:** yes

---

_Last updated: 2026-08-01T00:45:29.690Z._
