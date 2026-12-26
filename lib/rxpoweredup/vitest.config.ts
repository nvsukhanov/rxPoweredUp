import { defineConfig } from 'vitest/config';

export default defineConfig({
  cacheDir: '../../node_modules/.vite/lib/rxpoweredup',

  test: {
    globals: true,
    include: ['src/**/*.spec.ts'],
    setupFiles: [
      // imports 'reflect-metadata';
      './src/index.ts',
    ],
  },
});
