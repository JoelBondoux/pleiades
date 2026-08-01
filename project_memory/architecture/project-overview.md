# Pleiades

Pleiades is a deliberately small, unusually well-documented product project
built to demonstrate **AtlasMind inside VS Code**.

The product itself is a tactile stargazing companion. The more important part
of the repository is its committed AtlasMind project memory: roadmap, ideation
canvas, delivery state, testing strategy, risk register, Website Studio brief,
personality profile, custom-agent blueprints, and import-ready skills.

> Pleiades are daughters of Atlas. This repository gives AtlasMind a project it
> can know deeply, direct visibly, and build end to end.

## What the demo shows

Open the repository in VS Code with AtlasMind, then use
[DEMO_SCRIPT.md](./DEMO_SCRIPT.md) for the panel-by-panel tour.

- **Project dashboard:** meaningful completion, release-gate, testing, risk,
  delivery, and repository signals
- **Ideation:** a connected canvas of evidence, requirements, experiments,
  risks, and decisions
- **Personality:** project-specific operating defaults with a clear north star
- **Agents:** three purpose-built role blueprints for product, evidence, and
  demo direction
- **Skills:** safe, import-ready JavaScript skills for readiness checks, field
  notes, and observation summaries
- **Website Studio:** a complete website brief, page plan, design system,
  hosting path, and automation ideas
- **Build proof:** an interactive responsive website, rendered-HTML tests, and
  continuous integration

## Run the website

Requirements: Node.js 22.13 or later.

```bash
npm install
npm run dev
```

Then open the local URL printed in the terminal. The website is supporting
evidence for the AtlasMind story; it is not the primary demo surface.

## Verify the project

```bash
npm run lint
npm test
```

`npm test` performs a production build and makes assertions against the
server-rendered HTML.

## Repository map

```text
.atlasmind/skills/            import-ready custom AtlasMind skills
app/                          the Pleiades web companion
project_memory/agents/        personality and custom-agent blueprints
project_memory/               AtlasMind single source of truth
tests/                        rendered output regression tests
DEMO_SCRIPT.md                recording and screenshot runbook
```

## Data boundary

The weather, visibility, and observing-window values in the interface are
illustrative demo data. The journal form is a local interaction and does not
transmit or persist an email address. Any future location or account feature
must be designed behind explicit consent and a documented privacy boundary.

## Status

Version 0.4.0 is a demonstration release. The interaction model and committed
AtlasMind state are ready; live forecast integration and persistent journals
are intentionally beyond the MVP.

## License

[MIT](./LICENSE)

<!-- atlasmind-import
entry-path: architecture/project-overview.md
generator-version: 2
generated-at: 2026-08-01T00:30:30.555Z
source-paths: README.md
source-fingerprint: 6a275afa
body-fingerprint: 8090f4f2
-->
