module.exports = {
  '**/*.{js,jsx,ts,tsx}': (filenames) => {
    const _filenamesJoined = filenames.join(' ');
    return [
      'pnpm format',
      'pnpm lint',
      filenames.filter((file) => file.endsWith('.ts') || file.endsWith('.tsx')).length > 0
        ? 'pnpm check-types'
        : null,
    ].filter(Boolean);
  },

  '**/*.{json,md,css}': (_filenames) => {
    return ['pnpm format'];
  },

  '**/package.json': (_filenames) => {
    return ['pnpm format'];
  },
};
