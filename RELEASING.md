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
    expected `dist/` outputs, and does not include source, tests, scripts, or stories.

6. Commit the release metadata and tag it:

    ```bash
    git add package.json package-lock.json CHANGELOG.md
    git commit -m "chore(release): vX.Y.Z"
    git tag vX.Y.Z
    git push origin HEAD --tags
    ```

7. Publish from the tagged commit after confirming npm authentication and the `latest` or `next`
   dist-tag:

    ```bash
    npm publish --access public
    ```

    `prepublishOnly` runs the local lint, typecheck, test, and build gates. Use
    `npm publish --access public --tag next` for pre-releases.

8. Verify the published version in a temporary consumer project by installing it, importing the
   ESM and CommonJS entrypoints, and importing `@wtasnorg/ui/styles.css`.
9. Create the matching GitHub release from the tag and link the changelog section.

## Hotfix releases

For an urgent fix, branch from the released tag, apply the smallest safe change, add a patch
version entry to `CHANGELOG.md`, and repeat the checklist above. Do not publish from a branch whose
`package-lock.json` or generated docs differ from the commit being tagged.
