"use strict";

/**
 * Build the tutorial site that CI deploys to GitHub Pages: copy docs/ to
 * dist/site and add the Google AdSense tag when docs/site.json enables it.
 */

const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const DOCS = path.join(ROOT, "docs");

function adsenseTag({ enabled, client }) {
  if (typeof enabled !== "boolean") {
    throw new Error("docs/site.json: adsense.enabled must be true or false");
  }

  if (!enabled) {
    return "";
  }

  if (!/^ca-pub-\d{16}$/.test(client)) {
    throw new Error(
      "docs/site.json: adsense.client must be ca-pub- followed by 16 digits",
    );
  }

  return `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}" crossorigin="anonymous"></script>`;
}

function buildSite(outDir) {
  const read = (file) => fs.readFileSync(path.join(DOCS, file), "utf8");
  const { adsense } = JSON.parse(read("site.json"));
  const page = read("index.html").replace(
    "<!-- ADSENSE -->",
    adsenseTag(adsense),
  );

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), page);
  fs.writeFileSync(path.join(outDir, "sitemap.xml"), read("sitemap.xml"));
}

if (require.main === module) {
  buildSite(path.join(ROOT, "dist", "site"));
}

module.exports = { adsenseTag, buildSite };
