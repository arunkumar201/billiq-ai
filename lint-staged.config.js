module.exports = {
  '**/*.{js,jsx,ts,tsx}': (filenames) => {
    const filenamesJoined = filenames.join(' ');
    return [
      'pnpm format',
      'pnpm lint',
      filenames.filter((file) => file.endsWith('.ts') || file.endsWith('.tsx')).length > 0
        ? 'pnpm check-types'
        : null,
    ].filter(Boolean);
  },

  '**/*.{json,md,css}': (filenames) => {
    return ['pnpm format'];
  },

  '**/package.json': (filenames) => {
    return ['pnpm format'];
  },
};
