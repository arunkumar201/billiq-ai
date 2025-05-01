'use client';

import { env } from '@/env';
import { motion } from 'framer-motion';

export function MapSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mt-24 max-w-6xl mx-auto"
    >
      <div className="relative rounded-xl overflow-hidden border border-border/50">
        <div className="aspect-w-16 aspect-h-9 w-full">
          <div className="w-full h-full bg-muted/30 flex items-center justify-center">
            <div className="text-center">
              <iframe
                title="Billiq Map"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps/embed/v1/place?key=${env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&q=Space+Needle,Seattle+WA`}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
