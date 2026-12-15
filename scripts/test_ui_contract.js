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
const styles = read("styles.css");
const demoConfig = read("demo-config.js");
const demoScript = read("demo/demo.js");

assert.match(index, /href="\/"[^>]*aria-label="BeforeYouBuy home"/);
assert.match(sample, /href="\/"[^>]*aria-label="BeforeYouBuy home"/);
assert.match(demo, /href="\/"[^>]*aria-label="BeforeYouBuy home"/);
assert.match(index, /href="assets\/favicon\.svg"/);
assert.match(sample, /href="assets\/favicon\.svg"/);
assert.match(demo, /href="\.\.\/assets\/favicon\.svg"/);
assert.equal((index.match(/Try the demo/g) || []).length, 1, "homepage should have one header demo entry");
for (const [name, page] of [["homepage", index], ["example report", sample], ["demo", demo]]) {
  const primary = page.match(/<nav class="main-nav"[\s\S]*?<\/nav>/)?.[0] || "";
  assert.ok(primary.indexOf("How it works") < primary.indexOf("Example report"), `${name} nav should place How it works before Example report`);
  assert.ok(primary.indexOf("Example report") < primary.indexOf("Try the demo"), `${name} nav should place Example report before Try the demo`);
  assert.ok(primary.indexOf("Try the demo") < page.indexOf("Check a token"), `${name} nav should place Try the demo before Check a token`);
}
assert.match(index, /Run a test check/);
assert.match(index, /See how it works with a real token\./);
assert.match(index, /Explore the live demo/);
assert.match(index, /No crypto expertise needed/);
assert.match(index, /Which token are you thinking of buying\?/);
assert.match(index, /Check before you buy in three simple steps\./);
assert.match(index, /How we check a token/);
assert.match(index, /Protect yourself\. Help protect others\./);
assert.doesNotMatch(index, /Try an example token/);
assert.doesNotMatch(index, /It is not a recommendation to buy/);
assert.doesNotMatch(index, /Hand me the address/);
assert.doesNotMatch(index, /What you’ll see/);
assert.match(sample, /See what your report looks like/);
assert.match(sample, /This example uses fictional token information\./);
assert.match(demo, /Choose any token below for a live check powered by CoinGecko\./);
assert.match(demoConfig, /What does a widely traded token look like when checked\?/);
assert.match(styles, /\.header-demo-link \{[\s\S]*?background: var\(--signal\)/);
assert.match(styles, /\.demo-link \{[\s\S]*?color: var\(--signal\)/);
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
