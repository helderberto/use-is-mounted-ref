# Contributing

## Setup

Use the Node version in `.tool-versions`.

```bash
npm ci
```

## Scripts

| Script                  | Does                         |
| ----------------------- | ---------------------------- |
| `npm test`              | Runs the Vitest suite        |
| `npm run test:coverage` | Fails below 100% coverage    |
| `npm run format:check`  | Checks Prettier formatting   |
| `npm run lint`          | Runs ESLint                  |
| `npm run typecheck`     | Type-checks source and tests |
| `npm run build`         | Builds `dist/`               |

## Git hooks

[lefthook](https://lefthook.dev) runs a **pre-commit** hook that formats staged files and lints staged TypeScript. Write commit messages as [Conventional Commits](https://www.conventionalcommits.org): `npm run release -- draft` reads them.

Run `npm run commit` for a guided prompt.

## Pull requests

1. Fork the repo and create a branch: `git checkout -b feat/my-feature`
2. Write a failing test first, then make it pass
3. Commit: `git commit -m 'feat: add my feature'`
4. Push and open a pull request against `main`

## Releases

A change that ships adds an entry under `## [Unreleased]` in `CHANGELOG.md`. Run `npm run release -- draft`, then edit it. A push to `main` with entries there bumps the version, tags it and publishes to npm through [@helderberto/release](https://www.npmjs.com/package/@helderberto/release).
