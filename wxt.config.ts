import { defineConfig } from "wxt";

export default defineConfig({
  manifestVersion: 3,
  manifest: ({ browser }) => ({
    name: "Nixpkgs PR Tracker",
    description: "Shows which branch a Nixpkgs PR is merged into.",
    permissions: ["storage"],
    host_permissions: ["https://api.github.com/", "https://github.com/*"],
    action: {
      default_title: "Nixpkgs PR Tracker",
    },
    icons: {
      16: "icons/icon16.png",
      32: "icons/icon32.png",
      48: "icons/icon48.png",
      128: "icons/icon128.png",
    },
    ...(browser === "firefox"
      ? {
          browser_specific_settings: {
            gecko: {
              id: "nixpkgs-pr-tracker@tahayassine.me",
            },
          },
        }
      : {}),
  }),
});
