# Security review

The 0.4 MVP has no external API, application credentials, database, location
collection, or server-side form submission. The journal field is local-only.

The dependency review is closed with zero known `npm audit` findings in the
published lockfile. Persistence and live-data work must trigger a new review
because either would change the trust boundary.
