/* eslint-disable no-console */

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const index = read("index.html");
const sample = read("sample-report.html");
const demo = read("demo/index.html");
const app = read("app.js");
const demoConfig = read("demo-config.js");
const demoScript = read("demo/demo.js");

assert.match(index, /href="\/"[^>]*aria-label="BeforeYouBuy home"/);
assert.match(sample, /href="\/"[^>]*aria-label="BeforeYouBuy home"/);
assert.match(demo, /href="\/"[^>]*aria-label="BeforeYouBuy home"/);
assert.equal((index.match(/Try the demo/g) || []).length, 2, "homepage should have one header and one form demo entry");
assert.doesNotMatch(index, /<a href="\/demo\/">Live demo<\/a>/);
assert.match(index, /id="open-share-dialog"/);
assert.match(index, /id="share-dialog"/);
assert.match(index, /id="share-image-preview"/);
assert.match(index, /id="demo-report-navigation"/);
assert.match(app, /const requestId = \+\+reportRequestId/);
assert.match(app, /if \(requestId !== reportRequestId\) return;/);
assert.match(app, /https:\/\/wa\.me/);
assert.match(app, /https:\/\/twitter\.com\/intent\/tweet/);
assert.match(app, /https:\/\/t\.me\/share\/url/);
assert.match(app, /mailto:\?/);
assert.match(app, /canvas\.width = 1080/);
assert.match(app, /canvas\.height = 1350/);
assert.match(demo, /id="demo-grid"/);
assert.match(demo, /\.\.\/demo-config\.js/);
assert.equal((demoConfig.match(/address:/g) || []).length, 5, "demo config should contain five curated addresses");
assert.match(demoScript, /new URLSearchParams/);
assert.match(demoScript, /demo: "1"/);

console.log("UI contract tests passed: reset navigation, shared demo configuration, stale-request protection, and sharing surfaces.");
