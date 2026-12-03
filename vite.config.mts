import { resolve } from 'path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'src/index.ts'),
      name: 'useIsMountedRef',
      formats: ['es', 'cjs', 'umd'],
      fileName: (format) => {
        if (format === 'es') {
          return 'use-is-mounted-ref.es.js';
        }
        if (format === 'cjs') {
          return 'use-is-mounted-ref.cjs.js';
        }
        return 'use-is-mounted-ref.js';
      },
    },
    rollupOptions: {
      external: ['react'],
      output: {
        globals: { react: 'React' },
      },
    },
    sourcemap: true,
    minify: 'terser',
  },
});
