import { reactLibrary } from '@helderberto/eslint-config/react-library';
import vitest from '@vitest/eslint-plugin';

export default [
  { ignores: ['dist/', 'coverage/'] },
  ...reactLibrary,
  { files: ['src/**/*.ts'], rules: { 'import-x/no-namespace': 'error' } },
  {
    files: ['src/**/*.test.ts'],
    ...vitest.configs.recommended,
    rules: {
      ...vitest.configs.recommended.rules,
      'vitest/expect-expect': ['error', { assertFunctionNames: ['expect', 'expectTypeOf'] }],
    },
  },
];
