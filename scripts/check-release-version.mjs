import { readFile } from "node:fs/promises";

const tag = process.env.RELEASE_TAG ?? process.env.GITHUB_REF_NAME;

if (!tag) {
  console.error("Set RELEASE_TAG or GITHUB_REF_NAME to the release tag.");
  process.exit(1);
}

const packageVersion = JSON.parse(await readFile("package.json", "utf8")).version;
const releaseVersion = tag.replace(/^v/, "");

if (packageVersion !== releaseVersion) {
  console.error("Release version does not match package.json:", {
    release: releaseVersion,
    package: packageVersion,
  });
  process.exit(1);
}

console.log(`Release version matches package.json (${releaseVersion}).`);
