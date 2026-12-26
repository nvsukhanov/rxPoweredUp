import { defineConfig, globalIgnores } from 'eslint/config';
import reactHooks from 'eslint-plugin-react-hooks';
import stylistic from '@stylistic/eslint-plugin';
import myCommonRules from '@nvsukhanov/eslint-config-common';
import { parser } from 'typescript-eslint';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';

export default defineConfig([
  globalIgnores(['node_modules', 'dist', 'docs']),
  {
    plugins: {
      '@stylistic': stylistic,
    },
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx', '**/*.mjs', '**/*.cjs'],
    extends: [myCommonRules],
  },
  {
    languageOptions: {
      parser,
    },
    settings: {
      'import-x/resolver-next': [
        createTypeScriptImportResolver({
          project: ['./tsconfig.json'],
        }),
      ],
    },
    rules: {
      'import-x/order': [
        'error',
        {
          'groups': [['external', 'internal']],

          'pathGroups': [
            {
              pattern: '@app/**',
              group: 'external',
              position: 'after',
            },
          ],

          'newlines-between': 'always',
          'distinctGroup': false,
        },
      ],
    },
  },
  {
    files: ['toolbox/**/*.ts', 'toolbox/**/*.tsx'],
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      '@typescript-eslint/no-unused-expressions': [
        'error',
        { allowShortCircuit: true, allowTernary: true, allowTaggedTemplates: true },
      ],
      '@typescript-eslint/no-unused-vars': ['warn', { args: 'none', ignoreRestSiblings: true }],
      '@typescript-eslint/no-use-before-define': [
        'warn',
        { functions: false, classes: false, variables: false, typedefs: false },
      ],
      '@typescript-eslint/no-useless-constructor': 'warn',
    },
  },
]);
