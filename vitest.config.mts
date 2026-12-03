import { reactLibrary } from '@helderberto/vitest-config/react-library';
import { defineConfig, mergeConfig } from 'vitest/config';

export default mergeConfig(
  reactLibrary,
  defineConfig({
    test: {
      include: ['src/__tests__/**/*.{test,spec}.{ts,tsx}'],
      coverage: {
        reporter: ['text', 'json', 'html'],
        include: ['src/**/*.ts'],
        exclude: ['src/**/*.test.ts', 'src/__tests__/**'],
        thresholds: { 100: true },
      },
    },
  }),
);
