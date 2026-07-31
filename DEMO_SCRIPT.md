# AtlasMind demonstration runbook

The primary subject is **AtlasMind managing Pleiades inside VS Code**. The
website appears at the end as proof that the project state became a real build.

## One-time setup on the recording machine

The committed dashboard, ideation, roadmap, Website Studio, delivery, testing,
risk, security, debt, and Director state should load from `project_memory/`.
Three AtlasMind features intentionally remain VS Code-local:

1. **Personality:** open AtlasMind's Personality Profile, use
   `project_memory/agents/atlas-personality-profile.md` as the side-by-side
   source, and save the answers **for this project**.
2. **Custom agents:** in Agent Manager, create Constellation Curator, Sky Data
   Skeptic, and Demo Director from the blueprints in
   `project_memory/agents/`.
3. **Custom skills:** run **AtlasMind: Add Skill**, choose **Import existing
   file**, and import each JavaScript file from `.atlasmind/skills/`.

Do this openly before recording. It demonstrates AtlasMind configuration and
avoids implying that global VS Code state is repository-portable.

## Clean recording state

- Use a VS Code window containing only this repository.
- Collapse Explorer and terminal unless they are part of the shot.
- Set the AtlasMind panel wide enough that status labels do not wrap.
- Dismiss transient notifications and hide account details or credentials.
- Start the local site with `npm run dev`.
- Open `project_memory/project_soul.md` in an editor tab for a useful
  side-by-side reference.

## 90-second no-cut tour

| Time | AtlasMind surface | Visible signal | Narration |
| --- | --- | --- | --- |
| 0:00–0:10 | Project Dashboard → Overview | Project identity, roadmap movement, build/test/document signals | “Pleiades is a small observing companion, but AtlasMind knows the complete project around it.” |
| 0:10–0:22 | Roadmap | MVP mostly complete; accessibility evidence still open; beta work separated | “The demo is nearly ready. One evidence gate stays honestly open; live data is not smuggled into MVP.” |
| 0:22–0:37 | Ideation canvas | Central idea, audience insight, trust risk, decision, agent-portability contradiction | “The decisions remain connected to the evidence and the tension that produced them.” |
| 0:37–0:48 | Website Studio | Approved wireframe/design, review-state content, design tokens, Sites delivery | “Website Studio carries the same intent into page structure, visual language, and hosting.” |
| 0:48–0:58 | Risk / Security / Debt | Mitigated location risk, open attribution action, scheduled visual baseline | “Green does not mean empty: the project distinguishes a resolved boundary from work deliberately deferred.” |
| 0:58–1:08 | Personality Profile | North star, risk posture, memory boundary, signature phrase | “Atlas gets project-specific judgement: calm in tone, strict about truth and consent.” |
| 1:08–1:20 | Agent Manager | Three custom agents with distinct roles, skills, budgets, and completion rubrics | “The team is shaped around product coherence, evidence scepticism, and demo direction.” |
| 1:20–1:29 | Skills | Demo Readiness, Observation Summary, Capture Field Note | “Reusable skills make the project’s repeated checks and domain actions explicit.” |
| 1:29–1:40 | AtlasMind chat or Project Run | Run `demo-readiness` for `mvp` or ask the prompt below | “Atlas can turn all that state into the next safe move.” |
| 1:40–1:50 | Website preview | Interactive constellation and illustrative-data label | “And the management surface ends in working proof.” |

Suggested chat prompt:

> Plan the fastest safe route from the current MVP gate to a public
> demonstration. Use roadmap, risk, testing, delivery, and Website Studio
> evidence. Do not add new product scope.

## Screenshot set

Capture six frames at a consistent VS Code size:

1. **Overview:** roadmap progress plus testing, documentation, and repository
   signals
2. **Ideation:** focus the experiment card while keeping the trust-risk and
   portability contradiction visible
3. **Website Studio:** page status, palette, environment ladder, and automation
   idea
4. **Project controls:** risk, security, debt, or delivery with the open evidence
   item visible
5. **Personality:** north star, autonomy, risk posture, and memory boundary
6. **Agents + Skills:** three custom roles and three imported skills

The website itself needs only one supporting frame, preferably a narrow
side-by-side preview beside AtlasMind.

## Short skill demonstrations

### Demo Readiness

Run `demo-readiness` with:

```json
{ "gate": "mvp" }
```

Expected signal: five completed MVP items, two evidence items open, and no
high-severity oversight blocker.

### Observation Summary

Run `observation-summary` with:

```json
{ "star": "Atlas", "mode": "binoculars" }
```

Expected signal: a compact field note that explicitly says it is not live data.

### Capture Field Note

Use a fictional observation without precise location or contact data. The skill
writes a reviewable Markdown note to `project_memory/ideas/`.
