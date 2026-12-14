import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

// TypeScript is held at 6.x deliberately. typescript-eslint caps its peer at
// `typescript: >=4.8.4 <6.1.0`, and it supplies the *parser* — without it ESLint
// cannot read .ts/.tsx at all, so moving to TS 7 would mean no linting of the
// source whatsoever, react-hooks rules included. Bump both together once
// typescript-eslint ships TS 7 support.
export default tseslint.config(
  { ignores: ['dist/**'] },
  js.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
  // The flat config itself is plain JS and outside the type-aware program.
  {
    files: ['eslint.config.js'],
    ...tseslint.configs.disableTypeChecked,
  },
);
