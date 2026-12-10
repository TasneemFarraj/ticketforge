# TicketForge

Event ticketing & check-in platform built with Node.js by Tala and Tasneem.
Planning, tasks and decisions live in Notion: **TicketForge — Team HQ**.

## Requirements

- **Node.js 26.13.0** (pinned in `.nvmrc` and `package.json` → `engines`).
  `engine-strict=true` in `.npmrc` makes `npm` refuse any other version.
  - Windows (nvm-windows): `nvm install 26.13.0` then `nvm use 26.13.0`
  - macOS/Linux (nvm): `nvm install` then `nvm use` (reads `.nvmrc`)
- Git, and VS Code with the recommended extensions (VS Code will prompt you).

## First-time setup

```bash
git clone https://github.com/TasneemFarraj/ticketforge.git
cd ticketforge
npm ci          # installs exact versions from package-lock.json and the git hooks
npm run check   # lint + format check + tests: must be green
```

## Scripts

| Command              | What it does                                   |
| -------------------- | ---------------------------------------------- |
| `npm run dev`        | Run `src/index.js`, restart on file change     |
| `npm start`          | Run `src/index.js` once                        |
| `npm test`           | Run every `*.test.js` with `node:test`         |
| `npm run test:watch` | Re-run tests on change                         |
| `npm run lint`       | ESLint the whole repo (`lint:fix` to auto-fix) |
| `npm run format`     | Prettier-format everything                     |
| `npm run check`      | Everything CI runs, locally                    |

## Git hooks (Husky)

| Hook         | Runs                                             | Blocks when                          |
| ------------ | ------------------------------------------------ | ------------------------------------ |
| `pre-commit` | `lint-staged`: ESLint + Prettier on staged files | lint errors that can't be auto-fixed |
| `commit-msg` | `commitlint`                                     | message isn't Conventional Commits   |
| `pre-push`   | `npm run check`                                  | lint, format or tests fail           |

Example of a valid commit: `feat(pricing): add early-bird discount rule`.
CI (`.github/workflows/ci.yml`) runs the same checks on every pull request.

## Project layout

```
src/      application code (grows phase by phase)
test/     integration tests
katas/    Phase 0 JavaScript katas, one folder per kata
```

## Dependencies policy

Only dev tooling is installed now. Runtime libraries are added by the task that teaches them
(`pg` in Phase 2, `ws` in Phase 5, …). Every dependency must be explainable by both of us.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the team workflow.
