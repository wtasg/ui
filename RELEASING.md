# Release Checklist and Versioning Policy

`@wtasnorg/ui` is published to npm from a local release process. GitHub Actions are not used; every
gate must pass locally before publishing.

## Versioning policy

- Versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html) and are recorded in
  `package.json` as the single source of truth.
- While the major version is `0`, minor releases (`0.Y.0`) may include new features and breaking
  changes, and patch releases (`0.Y.Z`) contain backwards-compatible fixes and documentation/tooling
  updates. Breaking changes must be called out in `CHANGELOG.md` and the migration guide.
- Once `1.0.0` is released, incompatible public API changes require a major bump, backwards-compatible
  features require a minor bump, and backwards-compatible fixes require a patch bump.
- Public API includes package exports, component props and exported types, hooks, utilities, and
  documented CSS tokens. Internal files under `src/` that are not exported are not part of the public
  API.
- Pre-release identifiers (for example `1.0.0-beta.1`) may be used for preview releases and must be
  published under the `next` dist-tag until promoted to `latest`.

## Provenance and integrity

`@wtasnorg/ui` is published from a local checkout, so the repository does not add GitHub Actions or
other CI workflows. npm registry provenance (`npm publish --provenance`) requires a supported CI
provider's OIDC identity, so local publishes cannot create registry provenance attestations. Do not
claim registry provenance for local releases unless publishing is later moved to a supported CI
workflow with `--provenance` enabled.

Instead, each release records local provenance before publishing:

```bash
npm run validate:package
npm run release:provenance
```

`npm run release:provenance` packs the publishable package into a temporary directory and writes
`release/provenance.json` (gitignored) with:

- package name, version, tarball filename, file count, and unpacked size
- tarball SHA-256 digest and npm-compatible `sha512-...` integrity value
- source git commit, short commit, branch, exact tag, and clean/dirty status
- Node.js and npm versions plus build platform and architecture

After publishing, compare the registry integrity with the manifest's
`package.integrity` value:

```bash
npm view @wtasnorg/ui@<version> dist.integrity
```

The registry `dist.integrity` is a `sha512-...` value and must match the manifest's
`package.integrity` exactly. (The manifest also records a SHA-256 digest of the tarball for
tooling that prefers SHA-256; npm's registry does not expose a SHA-256 field, and its legacy
`dist.shasum` is SHA-1, so neither is comparable to the manifest's SHA-256.)

Keep `release/provenance.json` as a local verification artifact (it is gitignored); do not create a
GitHub Release for an npm release. Record the tarball integrity comparison in the release issue so
maintainers can verify the tarball and source commit. If CI publishing is adopted later, publish with
`npm publish --access public --provenance` from the tagged commit and verify the attestation with
`npm audit signatures`.

## Release checklist

1. Start from an up-to-date default branch with a clean working tree.
2. Review `CHANGELOG.md` and move the relevant `Unreleased` entries into a new version section with
   the release date.
3. Bump the version and update the lockfile:

    ```bash
    npm version <patch|minor|major> --no-git-tag-version
    npm install --package-lock-only
    ```

4. Install exactly from the lockfile and run the full local gates:

    ```bash
    npm ci
    npx playwright install chromium
    npm run check
    npm run test:e2e
    npm run perf:test
    ```

5. Verify the publishable package surface:

    ```bash
    npm run validate:package
    npm pack --dry-run
    ```

    Confirm the tarball contains `package.json`, `README.md`, `SECURITY.md`, `LICENSE`, and the
    expected `dist/` outputs (including `dist/colors.css`, `dist/tools/generate-color-palette.mjs`,
    and `dist/tools/palette.json`), and does not include source, tests, scripts, or stories.

6. Commit the release metadata and tag it, then verify the tagged tree is clean:

    ```bash
    git add package.json package-lock.json CHANGELOG.md
    git commit -m "chore(release): vX.Y.Z"
    git tag vX.Y.Z
    git status --short
    git push origin HEAD --tags
    ```

7. Generate the local provenance manifest from the tagged commit, confirm npm authentication and
   the `latest` or `next` dist-tag, then publish:

    ```bash
    npm run validate:package
    npm run release:provenance
    npm publish --access public
    ```

    `prepublishOnly` runs the local lint, typecheck, test, and build gates. Use
    `npm publish --access public --tag next` for pre-releases. Compare the published integrity
    from `npm view @wtasnorg/ui@X.Y.Z dist.integrity` with `package.integrity` in
    `release/provenance.json`.

8. Verify the published version in a temporary consumer project by installing it and importing the
   ESM and CommonJS entrypoints, `@wtasnorg/ui/styles.css`, opt-in `@wtasnorg/ui/colors.css`, and
   the packaged `dist/tools/generate-color-palette.mjs` generator.
9. **Do not create a GitHub Release.** `@wtasnorg/ui` is published to npm only from a local checkout
   per `AGENTS.md`. Keep `release/provenance.json` locally as the verification artifact.

## Hotfix releases

For an urgent fix, branch from the released tag, apply the smallest safe change, add a patch
version entry to `CHANGELOG.md`, and repeat the checklist above. Do not publish from a branch whose
`package-lock.json` or generated docs differ from the commit being tagged.
