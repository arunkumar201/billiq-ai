'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@billiq/ui/avatar';
import { Card, CardContent } from '@billiq/ui/card';
import { motion, useAnimation, useInView } from 'framer-motion';
import { Quote } from 'lucide-react';
import { useEffect, useRef } from 'react';

export interface Testimonial {
  content: string;
  author: {
    name: string;
    title: string;
    avatar: string;
  };
}

interface TestimonialsProps {
  title: string;
  subtitle: string;
  testimonials: Testimonial[];
}

export function Testimonials({ title, subtitle, testimonials }: TestimonialsProps) {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);

  // Duplicate testimonials for continuous carousel effect
  const extendedTestimonials = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section className="py-24 overflow-hidden bg-gradient-to-b from-background to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70"
          >
            {title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-muted-foreground sm:text-lg"
          >
            {subtitle}
          </motion.p>
        </div>

        {/* Carousel wrapper with center alignment */}
        <div className="flex justify-center">
          <div ref={ref} className="relative max-w-[calc(100vw-2rem)] overflow-hidden">
            {/* First row - moving right */}
            <motion.div
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1 },
              }}
              initial="hidden"
              animate={controls}
              className="-mx-4 pb-8 overflow-hidden"
            >
              <motion.div
                animate={{
                  x: [0, -1 * ((testimonials.length * 340) / 2)],
                }}
                transition={{
                  x: {
                    duration: 35,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: 'loop',
                    ease: 'linear',
                  },
                }}
                className="flex gap-4 px-4"
              >
                {extendedTestimonials.map((testimonial, i) => (
                  <TestimonialCard
                    key={`row1-${testimonial.author.name}-${i}`}
                    testimonial={testimonial}
                    isAlternate={i % 2 === 1}
                  />
                ))}
              </motion.div>
            </motion.div>

            {/* Second row - moving left */}
            <motion.div
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { delay: 0.2 } },
              }}
              initial="hidden"
              animate={controls}
              className="-mx-4 overflow-hidden"
            >
              <motion.div
                animate={{
                  x: [-1 * ((testimonials.length * 340) / 2), 0],
                }}
                transition={{
                  x: {
                    duration: 40,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: 'loop',
                    ease: 'linear',
                  },
                }}
                className="flex gap-4 px-4"
              >
                {extendedTestimonials.map((testimonial, i) => (
                  <TestimonialCard
                    key={`row2-${testimonial.author.name}-${i}`}
                    testimonial={testimonial}
                    isAlternate={i % 2 === 0}
                  />
                ))}
              </motion.div>
            </motion.div>

            {/* Gradient overlays for smooth edges */}
            <div className="absolute pointer-events-none inset-y-0 left-0 w-16 bg-gradient-to-r from-background/90 to-transparent z-10" />
            <div className="absolute pointer-events-none inset-y-0 right-0 w-16 bg-gradient-to-l from-background/90 to-transparent z-10" />
          </div>
        </div>

        {/* Subtle divider at bottom */}
        <div className="mt-16 h-px max-w-4xl mx-auto bg-gradient-to-r from-transparent via-border/50 to-transparent" />
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
  isAlternate,
}: {
  testimonial: Testimonial;
  isAlternate?: boolean;
}) {
  return (
    <Card
      className={`w-80 sm:w-80 md:w-96 flex-shrink-0 h-auto bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/20 
        transition-all duration-500 hover:shadow-lg hover:shadow-primary/5 overflow-hidden
        ${
          isAlternate
            ? 'bg-gradient-to-br from-card/50 to-card/70'
            : 'bg-gradient-to-br from-card/70 to-card/50'
        }`}
    >
      <CardContent className="p-4 sm:p-6 space-y-4">
        <Quote
          className={`h-5 w-5 sm:h-6 sm:w-6 ${isAlternate ? 'text-primary/70' : 'text-primary/50'}`}
        />
        <p className="text-sm sm:text-base leading-relaxed">{testimonial.content}</p>
        <div className="flex items-center gap-3 sm:gap-4 pt-2">
          <Avatar className="h-8 w-8 sm:h-10 sm:w-10 border-2 border-primary/10">
            <AvatarImage src={testimonial.author.avatar} alt={testimonial.author.name} />
            <AvatarFallback className="bg-primary/10 text-primary text-xs sm:text-sm">
              {testimonial.author.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-xs sm:text-sm font-medium">{testimonial.author.name}</p>
            <p className="text-xs text-muted-foreground">{testimonial.author.title}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
