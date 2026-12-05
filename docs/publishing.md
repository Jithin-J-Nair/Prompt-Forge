# Publishing `prompt-forge` to npm

Do **not** publish from CI automation without an intentional human step. These are the exact steps once you are ready for a public `npx prompt-forge` install.

## Preconditions

- [ ] `main` is green (lint, typecheck, tests, build)
- [ ] `CHANGELOG.md` has a matching version section
- [ ] `package.json` `version` bumped (semver)
- [ ] You are logged into npm as a maintainer of the `prompt-forge` package name

## Steps

```bash
git checkout main
git pull origin main

# sanity
npm ci
npm run typecheck
npm test
npm run build

# dry run — inspect the tarball file list
npm pack --dry-run

# publish (public MIT package)
npm publish --access public
```

`prepublishOnly` already runs typecheck + tests.

## Verify after publish

```bash
npx prompt-forge@latest "make a website for a gym" | head
npx prompt-forge@latest score examples/fitness-gym.md   # or any local .md
npx prompt-forge@latest mcp   # then Ctrl+C; should start stdio server without errors
```

CI also runs `npm pack` and smokes the CLI from the tarball on every verify job (forge, score, BYOK eval refusal without a key).

## What gets published

See the `files` whitelist in `package.json`: CLI (`bin` + `src/cli`), libraries (`src/lib`, `src/mcp`), `data/`, `knowledge/`, license, README, and selected docs. The Next.js app UI is **not** required for the CLI/MCP tarball to work, but `src/lib` is shared. CLI-reachable modules use relative imports (not `@/`) so the packed tarball runs under `tsx` without a Next.js path alias setup.

## Rollback

```bash
npm deprecate prompt-forge@<bad-version> "Use <good-version> instead"
# or unpublish within the npm time window (prefer deprecate)
```
