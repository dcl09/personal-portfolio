import babelParser from '@babel/eslint-parser'
import js from '@eslint/js'
import next from '@next/eslint-plugin-next'
import reactHooks from 'eslint-plugin-react-hooks'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'

export default defineConfig([
  globalIgnores(['.next/**', 'out/**', 'next-env.d.ts']),
  js.configs.recommended,
  {
    files: [
      'app/**/*.{ts,tsx}',
      'components/**/*.{ts,tsx}',
      'lib/**/*.ts',
      'next.config.ts',
    ],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: { plugins: ['@babel/plugin-syntax-typescript'] },
      },
    },
    extends: [
      next.configs['core-web-vitals'],
      reactHooks.configs.flat.recommended,
    ],
    // The JavaScript scope rules do not understand TypeScript-only references
    rules: { 'no-undef': 'off', 'no-unused-vars': 'off' },
  },
  {
    files: ['**/*.tsx'],
    languageOptions: {
      parserOptions: {
        babelOptions: {
          plugins: [
            '@babel/plugin-syntax-typescript',
            '@babel/plugin-syntax-jsx',
          ],
        },
      },
    },
  },
  { files: ['**/*.mjs'], languageOptions: { globals: globals.node } },
  {
    files: ['components/DraggablePolaroid.tsx', 'components/Portfolio.tsx'],
    // The static export serves pre-generated responsive images directly
    rules: { '@next/next/no-img-element': 'off' },
  },
])
