import { reactLibrary } from '@helderberto/eslint-config/react-library';

export default [
  { ignores: ['dist/', 'coverage/'] },
  ...reactLibrary,
  { files: ['src/**/*.ts'], rules: { 'import-x/no-namespace': 'error' } },
];
