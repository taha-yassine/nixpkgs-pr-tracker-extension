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
