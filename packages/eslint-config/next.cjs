// CommonJS version of next.js for compatibility
const baseConfig = require('./base.cjs');

/**
 * A custom ESLint configuration for libraries that use Next.js.
 *
 * @type {import("eslint").Linter.Config}
 * */
module.exports = {
  extends: [...baseConfig.extends, 'next/core-web-vitals'],
  parser: '@typescript-eslint/parser',
  plugins: [...baseConfig.plugins, 'react', 'react-hooks'],
  settings: {
    react: {
      version: 'detect',
    },
  },
  rules: {
    ...baseConfig.rules,
    'react/react-in-jsx-scope': 'off',
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
  },
  ignorePatterns: baseConfig.ignorePatterns,
};
