# Project overview

## Shape

Pleiades is a single-page React application built with the Next.js App Router
and vinext, deployed as a Cloudflare-compatible worker through OpenAI Sites.
It has no required database or authenticated surface.

## Runtime path

1. `app/page.tsx` renders the interactive observing guide.
2. `app/globals.css` owns the responsive editorial visual system.
3. `worker/index.ts` adapts the vinext app to the Cloudflare worker runtime.
4. `tests/rendered-html.test.mjs` imports the production worker and verifies the
   meaningful server-rendered surface.

## State and privacy

All interaction state is ephemeral browser state. The journal form prevents
submission and displays a local confirmation. No email, location, or observing
history leaves the page.

## Delivery

- Local development: vinext dev server
- Verification: lint, production build, rendered-HTML test
- Repository: GitHub with protected `main` intent and `develop` integration
- Public website: OpenAI Sites

## Deliberate constraints

- Keep the app small enough for a complete AtlasMind tour.
- Prefer committed project memory to proprietary demo fixtures.
- Treat future live forecasts as a separate, consent-aware beta capability.
