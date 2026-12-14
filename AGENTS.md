# AGENTS.md

React hooks that cancel async work on unmount. Public API only through `src/index.ts`.

## Code

- Tests sit next to each hook: `src/<name>.test.ts`. Cover Strict Mode for every hook
- Exported hooks get TSDoc with an `@example`, for editor hover

## Dependencies

- Run `npm audit fix` after bumps
- Blocked: TypeScript 7 (typescript-eslint needs <6.1)

## Verify

`npm test`, `npm run test:coverage`, `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run build`

Packaging changes: also run `npm run check:package`

## Git

- A shipped change adds an entry under `## [Unreleased]` in `CHANGELOG.md`: `npm run release -- draft`, then edit. Dev-only changes add none
- A push to main with entries under `[Unreleased]` releases: `Removed` cuts a major, `Added`, `Changed`, `Deprecated` a minor, `Fixed`, `Security` a patch
- Never edit `version` or released `CHANGELOG.md` sections by hand
- npm publishes through trusted publishing (GitHub OIDC). No `NPM_TOKEN` secret
- Run `git pull --rebase origin main` before pushing
- Breaking packaging changes (`exports` map, `.mjs`) wait for a major

## Docs

- README stays lean: why, install, quick start, API. Depth goes in `docs/*.md`
- Long examples go in `<details>`
- Prose: lead with the point, paragraphs under 240 characters, no em dashes, no filler
