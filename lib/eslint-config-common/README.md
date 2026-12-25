This package provides a common ESLint configuration for my projects.

## Requirements

- ESLint 9 or 10 (flat config)
- TypeScript 5.x or 6.0.x. TypeScript 7 is not supported yet, because `typescript-eslint` does not support it.

Peer dependencies:

```
npm i -D @nvsukhanov/eslint-config-common eslint @eslint/js typescript typescript-eslint @stylistic/eslint-plugin eslint-plugin-import-x
```

## Usage

```js
// eslint.config.mjs
import { defineConfig } from 'eslint/config';
import common from '@nvsukhanov/eslint-config-common';

export default defineConfig([
  {
    files: ['**/*.ts', '**/*.tsx'],
    extends: [common],
  },
]);
```

To resolve TypeScript path aliases, add `eslint-import-resolver-typescript` and configure it:

```js
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';

export default defineConfig([
  // ...
  {
    settings: {
      'import-x/resolver-next': [createTypeScriptImportResolver({ project: ['./tsconfig.json'] })],
    },
  },
]);
```

## Migrating from 0.1.x

- `eslint-plugin-import` is replaced by `eslint-plugin-import-x`. Rename `import/*` rules and settings in your own
  config to `import-x/*`.
- `import-x/no-rename-default`, which the `import-x` recommended preset enables, is turned off to keep the rule set
  unchanged.
- Presets are now applied before the rules of this package, so `import-x/no-duplicates` is reported as an error (it
  used to be downgraded to a warning).
- Peer dependencies changed: `typescript-eslint` replaces `@typescript-eslint/eslint-plugin` and
  `@typescript-eslint/parser`; `@stylistic/eslint-plugin` replaces `@stylistic/eslint-plugin-ts`;
  `eslint-config-prettier`, `eslint-import-resolver-typescript` and `eslint-plugin-import` are no longer required.
