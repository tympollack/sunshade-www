import { react } from '@digitalcanopy/eslint-config/react';
import { staged } from '@digitalcanopy/eslint-config/staged';
import globals from 'globals';

// Ecosystem lint rollout adoption (2026-12): shared strict react config,
// staged burndown last so its severities win. Ratchet lives in the lint
// script (--max-warnings N). Explicit react version: eslint-plugin-react
// 7.x crashes on eslint 10 during version detection — pinning bypasses it.
export default [
  ...react,
  {
    files: ['src/**/*.{ts,tsx,js,jsx}', 'tests/**/*.{ts,tsx,js,jsx}', 'vite.config.*', 'vitest.config.*'],
    languageOptions: { globals: { ...globals.browser } },
  },
  {
    // Node-side scripts, config, and worker code: process/Buffer/console.
    files: ['scripts/**/*.{js,mjs,cjs,ts}', 'worker/**/*.{ts,js}', '*.config.{js,mjs,cjs,ts}'],
    languageOptions: { globals: { ...globals.node } },
  },
  staged,
  {
    settings: { react: { version: '19.3.1' } },
  },
  { ignores: ['dist/**', 'coverage/**', 'public/**'] },
];
