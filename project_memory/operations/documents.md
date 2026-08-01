# Document Management

> Maintained by AtlasMind (Project Dashboard → Documents). This is the human-readable
> mirror of `documents.json`; edit either and the other is kept in sync from the dashboard.

AtlasMind never rewrites your documents automatically. This file records **where**
documents live and **which** ones should be kept current, so the dashboard can flag
staleness and offer an assisted update you trigger explicitly.

## Filing system

### Project memory — `project_memory/**/*.md`

AtlasMind single-source-of-truth documents.

### Docs — `docs`

Technical documentation

## Kept updated automatically

- **`README.md`** — README
  - Update cadence: When related code/config changes
  - Should track: Keep product capability, trust boundary, setup, and status current.
  - Last reviewed: never
- **`DEMO_SCRIPT.md`** — Demo runbook
  - Update cadence: When related code/config changes
  - Should track: Keep panel names, setup requirements, and recording beats current.
  - Last reviewed: never
- **`CHANGELOG.md`** — CHANGELOG
  - Update cadence: On every release
  - Should track: Record public product and AtlasMind-state changes.
  - Last reviewed: never
- **`SECURITY.md`** — SECURITY
  - Update cadence: When related code/config changes
  - Should track: Update whenever data collection or runtime boundaries change.
  - Last reviewed: never

---

_Last updated: 2026-08-01T00:37:52.587Z._
