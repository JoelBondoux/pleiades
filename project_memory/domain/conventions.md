# Build & Tooling Conventions

## TypeScript
- Target: ES2017
- Module: esnext
- Strict: true

## Git Ignore (top entries)
- /node_modules
- /.pnp
- .pnp.*
- .yarn/*
- !.yarn/patches
- !.yarn/plugins
- !.yarn/releases
- !.yarn/versions
- /coverage
- /.next/
- /.vinext/
- /out/
- .DS_Store
- *.pem
- npm-debug.log*
- yarn-debug.log*
- yarn-error.log*
- .pnpm-debug.log*
- .env*
- .vercel

<!-- atlasmind-import
entry-path: domain/conventions.md
generator-version: 2
generated-at: 2026-08-01T00:30:30.555Z
source-paths: tsconfig.json | .gitignore | .editorconfig | .prettierrc | eslint.config.js | .eslintrc.json | .eslintrc.js | Dockerfile | docker-compose.yml | Makefile
source-fingerprint: 07d2abef
body-fingerprint: f2dd95bf
-->
