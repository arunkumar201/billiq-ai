// CommonJS version of base.js for compatibility
const eslintConfigPrettier = require('eslint-config-prettier');
const onlyWarn = require('eslint-plugin-only-warn');

/**
 * A shared ESLint configuration for the repository.
 *
 * @type {import("eslint").Linter.Config}
 * */
module.exports = {
  extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended', 'prettier'],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint', 'turbo'],
  rules: {
    '@typescript-eslint/no-unused-vars': 'warn',
    '@typescript-eslint/no-explicit-any': 'warn',
    'turbo/no-undeclared-env-vars': 'warn',
  },
  ignorePatterns: ['dist/**'],
};
