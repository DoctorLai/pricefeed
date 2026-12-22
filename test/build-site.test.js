"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const { adsenseTag, buildSite } = require("../scripts/build-site");
const { adsense } = require("../docs/site.json");

const client = "ca-pub-1234567890123456";

test("adsenseTag returns the tag only when ads are enabled", () => {
  const tag = adsenseTag({ enabled: true, client });
  assert.ok(tag.includes(`adsbygoogle.js?client=${client}"`));
  assert.equal(adsenseTag({ enabled: false, client }), "");
});

test("adsenseTag rejects invalid settings", () => {
  assert.throws(
    () => adsenseTag({ enabled: "false", client }),
    /adsense\.enabled/,
  );
  assert.throws(
    () => adsenseTag({ enabled: true, client: "pub-123" }),
    /adsense\.client/,
  );
});

test("buildSite applies the ad settings and keeps the sitemap in sync", () => {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "pricefeed-site-"));

  try {
    buildSite(outDir);
    const page = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
    const sitemap = fs.readFileSync(path.join(outDir, "sitemap.xml"), "utf8");
    const [, canonical] = page.match(/<link rel="canonical" href="([^"]+)"/);

    assert.equal(page.includes("adsbygoogle.js"), adsense.enabled);
    assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
  } finally {
    fs.rmSync(outDir, { recursive: true, force: true });
  }
});
