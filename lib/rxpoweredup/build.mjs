import { execSync } from 'node:child_process';
import { copyFileSync, rmSync } from 'node:fs';

const LIB_DIR = import.meta.dirname;
const OUT_DIR = `${LIB_DIR}/../../dist/rxpoweredup`;

const COMMANDS = [
  // sources are emitted without comments, declarations keep them, hence two passes
  'tsc -p tsconfig.lib.json',
  'tsc -p tsconfig.lib.json --declaration --emitDeclarationOnly --removeComments false',
  'rollup --config rollup.config.ts --configPlugin typescript',
];

rmSync(OUT_DIR, { recursive: true, force: true });

for (const command of COMMANDS) {
  execSync(command, { cwd: LIB_DIR, stdio: 'inherit' });
}

copyFileSync(`${LIB_DIR}/package.json`, `${OUT_DIR}/package.json`);
copyFileSync(`${LIB_DIR}/README.md`, `${OUT_DIR}/README.md`);
copyFileSync(`${LIB_DIR}/../../LICENSE`, `${OUT_DIR}/LICENSE`);
