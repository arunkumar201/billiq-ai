'use client';

import { motion } from 'framer-motion';

export function PageHeader() {
  return (
    <div className="text-center mb-16">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400"
      >
        Get in Touch
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-4 text-xl text-muted-foreground max-w-2xl mx-auto"
      >
        Have questions about Billiq? We're here to help. Reach out to our team and we'll get back to
        you as soon as possible.
      </motion.p>
    </div>
  );
}
