#!/usr/bin/env node
/**
 * Generate the API reference of a docs site with the typedoc of this package.
 *
 * Run it from a docs package directory. It passes its arguments to typedoc,
 * which reads typedoc.config.mjs there. The docs package then needs neither
 * typedoc, nor its plugins, nor typescript among its own dependencies.
 *
 * Usage: ds-docs-api [typedoc options]
 */
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";

const require = createRequire(import.meta.url);
const manifestPath = require.resolve("typedoc/package.json");
const { bin } = require(manifestPath);
const cli = resolve(dirname(manifestPath), typeof bin === "string" ? bin : bin.typedoc);

const { status, error } = spawnSync(process.execPath, [cli, ...process.argv.slice(2)], {
	stdio: "inherit",
});
if (error) throw error;
process.exit(status ?? 1);
