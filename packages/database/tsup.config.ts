import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['index.ts'],
  format: ['cjs'],
  target: 'es2022',
  sourcemap: false,
  dts: false,
  clean: true,
  external: [
    '@prisma/client',
    './generated/client',
    '../generated/client',
    'prisma',
  ],
  treeshake: true,
  splitting: false,
  minify: false,
});
