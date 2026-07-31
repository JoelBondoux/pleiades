# Security and safety

## Current attack surface

Pleiades is a public read-only web page with local React interaction. It does
not authenticate users, accept uploads, persist form data, request location, or
call third-party APIs.

## Guardrails

- Keep secrets out of source and project memory.
- Treat all future third-party data as untrusted input.
- Do not introduce precise location when an approximate region is sufficient.
- Provide deletion and retention controls before persisting a journal.
- Re-run security review when the data boundary changes.
