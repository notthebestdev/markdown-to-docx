import { buildSync, type BuildOptions } from "esbuild";

const commonConfig: BuildOptions = {
  bundle: true,
  minify: true,
  sourcemap: false,
  target: "esnext",
  platform: "node",
  format: "esm",
  banner: {
    js: 'import { createRequire } from "node:module"; const require = createRequire(import.meta.url);',
  },
};

const selfTypesBanner =
  '/* @ts-self-types="./index.d.ts" */\n' + commonConfig.banner!.js;

buildSync({
  entryPoints: ["src/app.ts"],
  outfile: "dist/app.js",
  ...commonConfig,
});

buildSync({
  entryPoints: ["src/index.ts"],
  outfile: "dist/index.js",
  ...commonConfig,
  banner: { js: selfTypesBanner },
});
