import stylistic from '@stylistic/eslint-plugin';
import tsEslint from 'typescript-eslint';
import jsEslint from '@eslint/js';
import { importX } from 'eslint-plugin-import-x';

export default [
  jsEslint.configs.recommended,
  ...tsEslint.configs.recommended,
  importX.flatConfigs.recommended,
  importX.flatConfigs.typescript,
  importX.flatConfigs.errors,
  importX.flatConfigs.warnings,
  {
    plugins: {
      '@stylistic': stylistic,
    },
    languageOptions: {
      parser: tsEslint.parser,
    },
    rules: {
      'no-console': [
        'error',
        {
          allow: ['warn', 'error'],
        },
      ],
      '@stylistic/arrow-spacing': 'error',
      '@stylistic/arrow-parens': 'error',
      '@stylistic/computed-property-spacing': 'error',
      '@stylistic/key-spacing': [
        'error',
        {
          beforeColon: false,
          afterColon: true,
        },
      ],
      '@stylistic/keyword-spacing': 'error',
      '@stylistic/lines-between-class-members': 'error',
      '@stylistic/max-statements-per-line': [
        'error',
        {
          max: 1,
        },
      ],
      '@stylistic/member-delimiter-style': 'error',
      '@stylistic/new-parens': 'error',
      '@stylistic/no-floating-decimal': 'error',
      '@stylistic/no-multi-spaces': 'error',
      '@stylistic/no-multiple-empty-lines': 'error',
      '@stylistic/no-whitespace-before-property': 'error',
      '@stylistic/one-var-declaration-per-line': 'error',
      '@stylistic/padded-blocks': ['error', 'never'],
      '@stylistic/operator-linebreak': ['off'],
      '@stylistic/semi': 'error',
      '@stylistic/quotes': ['error', 'single', { avoidEscape: true }],
      '@stylistic/quote-props': ['error', 'consistent-as-needed'],
      '@stylistic/space-before-blocks': 'error',
      '@stylistic/space-before-function-paren': [
        'error',
        {
          anonymous: 'always',
          named: 'never',
          asyncArrow: 'always',
        },
      ],
      '@stylistic/space-in-parens': 'error',
      '@stylistic/space-infix-ops': 'error',
      '@stylistic/spaced-comment': 'error',
      '@stylistic/switch-colon-spacing': 'error',
      '@stylistic/template-curly-spacing': 'error',
      '@stylistic/type-annotation-spacing': 'error',
      '@stylistic/type-generic-spacing': 'error',
      '@stylistic/type-named-tuple-spacing': 'error',
      '@typescript-eslint/explicit-function-return-type': 'error',
      '@typescript-eslint/member-ordering': [
        'error',
        {
          default: [
            'public-static-field',
            'protected-static-field',
            'private-static-field',
            'public-static-method',
            'protected-static-method',
            'private-static-method',
            'public-abstract-field',
            'protected-abstract-field',
            'public-instance-field',
            'protected-instance-field',
            'private-instance-field',
            'constructor',
            'public-abstract-method',
            'protected-abstract-method',
            ['get', 'set'],
            'public-instance-method',
            'protected-instance-method',
            'private-instance-method',
          ],
        },
      ],
      '@typescript-eslint/no-inferrable-types': [
        'error',
        {
          ignoreParameters: true,
        },
      ],
      '@typescript-eslint/naming-convention': [
        'error',
        {
          selector: 'variable',
          modifiers: ['const', 'exported'],
          format: ['UPPER_CASE'],
        },
        {
          selector: 'parameter',
          format: ['camelCase'],
          leadingUnderscore: 'allow',
        },
        {
          selector: 'typeLike',
          format: ['PascalCase'],
        },
        {
          selector: 'interface',
          format: ['PascalCase'],
          custom: {
            regex: '^I[A-Z]',
            match: true,
          },
        },
      ],
      '@typescript-eslint/no-shadow': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      'import-x/no-cycle': [
        'error',
        {
          maxDepth: 1,
        },
      ],
      'import-x/order': [
        'error',
        {
          'groups': [['external', 'internal']],
          'newlines-between': 'always',
          'distinctGroup': false,
        },
      ],
      'sort-imports': [
        'error',
        {
          allowSeparatedGroups: true,
          ignoreDeclarationSort: true,
        },
      ],
      'import-x/no-useless-path-segments': [
        'error',
        {
          noUselessIndex: true,
        },
      ],
      'import-x/no-self-import': ['error'],
      'import-x/exports-last': ['error'],
      'import-x/no-duplicates': ['error'],
      'import-x/first': ['error'],
      'import-x/newline-after-import': ['error'],
      'import-x/no-mutable-exports': ['error'],
      // added by import-x's recommended preset; eslint-plugin-import never had it
      'import-x/no-rename-default': 'off',
    },
  },
];
