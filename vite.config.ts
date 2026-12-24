import { defineConfig } from "vite-plus";

export default defineConfig({
	staged: {
		"*": "vp check --fix",
	},
	lint: {
		options: { typeAware: true, typeCheck: true },
	},
	// The declarations of the config factories, from their JSDoc (pnpm run types).
	// They go to types/, not src/, so that nothing shadows the source.
	pack: {
		entry: ["src/config.mjs", "src/typedoc.mjs"],
		outDir: "types",
		unbundle: true,
		dts: { dtsOnly: true },
	},
	fmt: {
		ignorePatterns: [
			// oxfmt markdown printer ignores useTabs
			"**/*.md",
			// The corporate chrome that scripts/sync-chrome.mts vendors. It stays byte-exact.
			"src/chrome/**",
			// The output of pnpm run types. A format pass would fight the generator.
			"types/**",
		],
	},
});
