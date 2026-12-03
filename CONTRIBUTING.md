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

[lefthook](https://lefthook.dev) runs a **pre-commit** hook that formats staged files and lints staged TypeScript. Write commit messages as [Conventional Commits](https://www.conventionalcommits.org): semantic-release reads them.

Run `npm run commit` for a guided prompt.

## Pull requests

1. Fork the repo and create a branch: `git checkout -b feat/my-feature`
2. Write a failing test first, then make it pass
3. Commit: `git commit -m 'feat: add my feature'`
4. Push and open a pull request against `main`

## Releases

[semantic-release](https://github.com/semantic-release/semantic-release) publishes from `main`. It sets the version and updates `CHANGELOG.md` from commit types, so don't edit either by hand.
