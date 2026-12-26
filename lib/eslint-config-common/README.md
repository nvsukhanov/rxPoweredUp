This package provides a common ESLint configuration for my projects.

## Requirements

- ESLint 10 (flat config), which needs Node.js `^20.19.0 || ^22.13.0 || >=24`
- TypeScript 5.x or 6.0.x. TypeScript 7 is not supported yet, because `typescript-eslint` does not support it.

Peer dependencies:

```
npm i -D @nvsukhanov/eslint-config-common eslint @eslint/js typescript@6 typescript-eslint @stylistic/eslint-plugin eslint-plugin-import-x eslint-import-resolver-typescript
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

Imports are resolved by `eslint-import-resolver-typescript`. Path aliases from the `tsconfig.json` in the project root
work out of the box. To use another tsconfig, configure the resolver:

```js
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';

export default defineConfig([
  // ...
  {
    settings: {
      'import-x/resolver-next': [createTypeScriptImportResolver({ project: ['./tsconfig.base.json'] })],
    },
  },
]);
```

## Migrating from 0.1.x

- ESLint 10 is required, together with `@eslint/js` 10 and `@stylistic/eslint-plugin` 6. ESLint 9 is no longer
  supported.
- The ESLint 10 recommended set adds `no-unassigned-vars`, `no-useless-assignment` and `preserve-caught-error`.
- `eslint-plugin-import` is replaced by `eslint-plugin-import-x`. Rename `import/*` rules and settings in your own
  config to `import-x/*`.
- `import-x/no-rename-default`, which the `import-x` recommended preset enables, is turned off to keep the rule set
  unchanged.
- Presets are now applied before the rules of this package, so `import-x/no-duplicates` is reported as an error (it
  used to be downgraded to a warning).
- Peer dependencies changed: `typescript-eslint` replaces `@typescript-eslint/eslint-plugin` and
  `@typescript-eslint/parser`; `@stylistic/eslint-plugin` replaces `@stylistic/eslint-plugin-ts`;
  `eslint-config-prettier` and `eslint-plugin-import` are no longer required.
