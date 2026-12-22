"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

test("feed.js reads the account and key from FEED_STEEM_* variables", () => {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "pricefeed-"));

  try {
    // With no exchanges, feed.js exits right after it checks the credentials,
    // so this test never fetches a price or broadcasts.
    fs.writeFileSync(
      path.join(cwd, "config.json"),
      JSON.stringify({ rpc_nodes: ["a", "b", "c"], exchanges: [] }),
    );

    const { stdout } = spawnSync(
      process.execPath,
      [path.join(__dirname, "..", "feed.js")],
      {
        cwd,
        encoding: "utf8",
        env: {
          FEED_STEEM_ACCOUNT: "tester",
          FEED_STEEM_ACTIVE_KEY: "key",
          // The coverage thresholds assume that no test loads feed.js.
          NODE_V8_COVERAGE: "",
        },
      },
    );

    assert.match(stdout, /No exchanges are specified/);
  } finally {
    fs.rmSync(cwd, { recursive: true, force: true });
  }
});
