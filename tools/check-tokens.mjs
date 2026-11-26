#!/usr/bin/env node
/**
 * Token reference integrity check.
 *
 * Components must consume `var(--mf-...)` semantic tokens only, and every
 * consumed token must be defined by the shared token source (src/tokens.json,
 * emitted to workbench/.generated/tokens.css) or src/foundation.css.
 *
 * Exit code 1 when a consumed token is not defined anywhere.
 */
import { readFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

// Tokens intentionally provided by a behavior library at runtime, not by our token source.
const WHITELIST = new Set(["--mf-trigger-width"]);

const sources = [
  "workbench/.generated/tokens.css",
  "src/foundation.css",
];
const consumers = [
  "packages/react/src/styles.css",
  "src/foundation.css",
];

const defined = new Set();
for (const file of sources) {
  const css = readFileSync(path.join(ROOT, file), "utf8");
  for (const match of css.matchAll(/(--mf-[\w-]+)\s*:/g)) defined.add(match[1]);
}

let missing = [];
let consumedCount = 0;
for (const file of consumers) {
  const css = readFileSync(path.join(ROOT, file), "utf8");
  for (const match of css.matchAll(/var\((--mf-[\w-]+)/g)) {
    const name = match[1];
    consumedCount += 1;
    if (!defined.has(name) && !WHITELIST.has(name)) missing.push(`${file}: ${name}`);
  }
}

// Raw color/typography values must not leak into component CSS.
const css = readFileSync(path.join(ROOT, "packages/react/src/styles.css"), "utf8");
const colorLiterals = [];
const body = css.replace(/\/\*[^]*?\*\//g, "");
for (const match of body.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) colorLiterals.push(match[0]);
for (const match of body.matchAll(/(?<![-\w])\brgba?\(/g)) colorLiterals.push(match[0]);

let failed = false;
if (missing.length > 0) {
  failed = true;
  console.error(`✗ missing token definitions (${missing.length}):`);
  for (const item of [...new Set(missing)]) console.error(`  ${item}`);
} else {
  console.log(`✓ all consumed --mf-* tokens are defined (${consumedCount} references)`);
}
if (colorLiterals.length > 0) {
  failed = true;
  console.error(`✗ raw color literals in component CSS (${colorLiterals.length}): ${[...new Set(colorLiterals)].join(", ")}`);
} else {
  console.log("✓ no raw color literals in component CSS");
}

process.exit(failed ? 1 : 0);
