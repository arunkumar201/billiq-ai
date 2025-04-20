// tailwind config is required for editor support

import { dirname, join } from 'node:path';
import sharedConfig from '@billiq/tailwind-config';
import type { Config } from 'tailwindcss';

const config: Pick<Config, 'content' | 'presets'> = {
  content: ['./app/**/*.tsx'],
  presets: [sharedConfig],
};

export default config;
