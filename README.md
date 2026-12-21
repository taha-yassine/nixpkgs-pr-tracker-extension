# Nixpkgs PR Tracker Extension

![demo](./assets/demo.gif)

Browser extension to show which branch a Nixpkgs PR is merged into.

Based on [nixpkgs-tracker](https://github.com/ocfox/nixpkgs-tracker).

- [Get from Chrome Web Store](https://chromewebstore.google.com/detail/dfegdjaaeknfijoampgepckelacpblje)
- [Get from Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nixpkgs-pr-tracker/)

## Features

- Adds the branch the PR is currently merged into to the "Merged" pill on PR pages in `nixpkgs`.
- Allows providing a GitHub token to avoid rate limiting.

## Development

### Prerequisites

- [pnpm](https://pnpm.io/installation)

### Install dependencies

```sh
pnpm install
```

### Develop (with auto-reload)

```sh
pnpm dev          # Chrome
pnpm dev:firefox  # Firefox
```

This launches a browser with the extension pre-loaded and reloads automatically on changes.

### Build & package

```sh
pnpm build          # .output/chrome-mv3
pnpm build:firefox  # .output/firefox-mv3
pnpm zip            # Zip for Chrome Web Store
pnpm zip:firefox    # Zip for Firefox Add-ons
```

## Release

Publishing a GitHub release automatically builds the extension, attaches the
Chrome and Firefox packages to the release, and submits them to both browser
stores using `wxt submit`. The release tag must match the version in
`package.json` with an optional `v` prefix (for example `v0.1.4` for version
`0.1.4`).

Bump the version in `package.json` (for example with `pnpm version`), commit the
change, and create the matching release tag. The publishing workflow verifies
that `package.json` matches the release tag before uploading.

Configure these GitHub Actions repository secrets before publishing a release:

- `CHROME_PUBLISHER_ID`
- `CHROME_CLIENT_ID`
- `CHROME_CLIENT_SECRET`
- `CHROME_REFRESH_TOKEN`
- `FIREFOX_JWT_ISSUER`
- `FIREFOX_JWT_SECRET`

You can use `pnpm wxt submit init` locally to help configure store credentials,
and `pnpm wxt submit --dry-run` to test submissions without publishing.

Both stores review submissions asynchronously, so a successful workflow means
the release was submitted, not necessarily that it is already publicly listed.
