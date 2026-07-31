# Delivery runbook

## Local to private preview

1. Verify the roadmap and public claims still match the implementation.
2. Run `npm run lint` and `npm test`.
3. Publish the exact committed source state to a private Sites version.
4. Capture mobile, keyboard, contrast, and reduced-motion evidence.

## Private preview to public demonstration

1. Resolve or accept release-gating findings.
2. Update `CHANGELOG.md` and `package.json`.
3. Require passing GitHub Project checks.
4. Promote the saved Sites version and tag the matching Git commit.

## Rollback

Redeploy the last verified saved Sites version and move the GitHub release
pointer only through a new reviewed commit. Never force-push `main`.
