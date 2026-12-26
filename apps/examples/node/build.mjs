import { build } from 'esbuild';

import { rmSync } from 'node:fs';

const APP_DIR = import.meta.dirname;
const OUT_DIR = `${APP_DIR}/../../../dist/node-examples`;

rmSync(OUT_DIR, { recursive: true, force: true });

await build({
  entryPoints: ['motor-speed', 'port-value', 'pf-motor-power'].map((name) => `${APP_DIR}/src/${name}.ts`),
  outdir: OUT_DIR,
  outExtension: { '.js': '.mjs' },
  tsconfig: `${APP_DIR}/tsconfig.app.json`,
  platform: 'node',
  format: 'esm',
  target: 'esnext',
  bundle: true,
  packages: 'external',
  logLevel: 'info',
});
