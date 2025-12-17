import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import css from '@eslint/css';
import { defineConfig } from 'eslint/config';
import perfectionist from 'eslint-plugin-perfectionist';
import eslintPluginImport from 'eslint-plugin-import';
import unusedImports from 'eslint-plugin-unused-imports';
import eslintConfigPrettier from 'eslint-config-prettier/flat';

export default defineConfig([
  { languageOptions: { globals: { ...globals.browser }, parserOptions: { project: true }, sourceType: 'module' } },
  { ignores: ['dist', '**/*.d.ts', '**/*.config.(c?[jt]s?(x))'] },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      perfectionist.configs['recommended-natural'],
      eslintPluginImport.flatConfigs.recommended,
      ...tseslint.configs.recommended,
      ...tseslint.configs.strictTypeChecked,
      eslintConfigPrettier,
    ],
    plugins: { 'unused-imports': unusedImports },
  },
  { files: ['**/*.css'], plugins: { css }, language: 'css/css', extends: ['css/recommended'] },
]);
