import { execSync } from 'node:child_process';
import { copyFileSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const ROOT_DIR = import.meta.dirname;
const OUT_DIR = `${ROOT_DIR}/dist/rxpoweredup`;

const COMMANDS = [
  // sources are emitted without comments, declarations keep them, hence two passes
  'tsc -p tsconfig.build.json',
  'tsc -p tsconfig.build.json --declaration --emitDeclarationOnly --removeComments false',
  'rollup --config rollup.config.ts --configPlugin typescript',
];

// fields that make sense only in the repo; 'private' prevents publishing from the root instead of dist
const REPO_ONLY_FIELDS = ['private', 'scripts', 'devDependencies', 'overrides'];

rmSync(OUT_DIR, { recursive: true, force: true });

for (const command of COMMANDS) {
  execSync(command, { cwd: ROOT_DIR, stdio: 'inherit' });
}

const manifest = JSON.parse(readFileSync(`${ROOT_DIR}/package.json`, 'utf8'));
for (const field of REPO_ONLY_FIELDS) {
  delete manifest[field];
}
writeFileSync(`${OUT_DIR}/package.json`, `${JSON.stringify(manifest, null, 2)}\n`);

copyFileSync(`${ROOT_DIR}/README.md`, `${OUT_DIR}/README.md`);
copyFileSync(`${ROOT_DIR}/LICENSE`, `${OUT_DIR}/LICENSE`);
