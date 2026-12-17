---
applyTo: '.github/workflows/**,release.config.js,package.json,rollup.config.js,typedoc.json'
name: ts-sdp CI/CD
description: Use when reviewing checks, builds, documentation generation, package entry points, or semantic-release behavior.
---

# CI/CD Instructions

## Pull-request checks

- Read `.github/workflows/pull-request-checks.yml` before changing or describing CI.
- Pull requests install with Yarn, then run `yarn test:lint` and `yarn test:coverage`.
- Prettier, spelling, build, TypeScript validation, docs generation, and the aggregate `yarn test` command are not current pull-request gates.
- Do not claim a check is CI-enforced unless the workflow invokes it.

## Build and package outputs

- Rollup builds ESM and CommonJS JavaScript plus bundled TypeScript declarations from `src/index.ts`.
- Keep `package.json` `main`, `module`, `types`, and `exports` aligned with Rollup outputs.
- The npm package includes only `dist/**/*`.
- The package has no runtime `dependencies`; review any proposed runtime package as a compatibility and supply-chain change.
- Generated API files belong under `docs/api/`.
- Cleanup must not delete maintained files under `docs/contributing/` or `docs/knowledge-base/`.

## Release

- semantic-release runs on pushes to `main`.
- The next version is derived from Conventional Commit types on merged commits.
- The workflow publishes to the public npm registry through npm Trusted Publishing (GitHub OIDC).
  The npm trusted publisher is bound to the `webex/ts-sdp` repository, the `release.yaml` workflow file, and the `npm-publish` environment.
- The `validate-and-build` job runs lint, tests, and build on a GitHub-hosted runner with read-only permissions and no publish credentials, then uploads `dist/` as an artifact.
- The `release` job runs on a GitHub-hosted runner because npm does not support Trusted Publishing on self-hosted runners.
  It requests `id-token: write`, installs dependencies with `--ignore-scripts`, downloads the `dist/` artifact without rebuilding, and runs `yarn release`.
- semantic-release pushes the release commit and version tag before it publishes to npm.
  If the tag exists but npm does not have that version, rerunning can skip the upload. Treat this as a release incident.
- The release commit includes the updated changelog and package manifest, plus any lockfile changes.
- Treat changes to parser behavior, serialization, `src/index.ts`, exported signatures, entry points, declarations, or runtime dependencies as compatibility-sensitive.

## Failure triage

- **Build or test failure in a PR** — fix the issue before rerunning.
- **Infrastructure failure** (runner, registry, or network) — rerun after it recovers.
- **Release failure on `main`** — check the Git tag and the exact npm version before retrying.

## Safety

- Never expose or log CI secrets.
- Do not add a stored npm publish token to the workflow.
- Do not run semantic-release or npm publishing locally unless the user explicitly requests a coordinated release.
