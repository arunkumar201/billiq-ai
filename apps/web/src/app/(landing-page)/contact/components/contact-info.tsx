"use client";

import { motion } from "framer-motion";
import { Building, Mail, Phone } from "lucide-react";
import { SocialLinks } from "./social-links";

export function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-8 lg:sticky lg:top-10"
    >
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Contact Information</h2>
        <p className="mt-2 text-muted-foreground">
          Reach out through any of these channels or fill out the form.
        </p>
      </div>

      <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-6 space-y-6">
        <div className="flex items-start">
          <div className="p-2 rounded-full bg-primary/10 text-primary mr-4">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-medium">Email Us</h3>
            <p className="text-sm text-muted-foreground mt-1">We'll respond within 24 hours</p>
            <a
              href="mailto:hello@billiq.ai"
              className="text-primary hover:text-primary/80 mt-1 block"
            >
              hello@billiq.ai
            </a>
          </div>
        </div>

        <div className="flex items-start">
          <div className="p-2 rounded-full bg-primary/10 text-primary mr-4">
            <Phone className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-medium">Call Us</h3>
            <p className="text-sm text-muted-foreground mt-1">Mon-Fri from 9am to 5pm (PST)</p>
            <a href="tel:+1-555-123-4567" className="text-primary hover:text-primary/80 mt-1 block">
              +1 (555) 123-4567
            </a>
          </div>
        </div>

        <div className="flex items-start">
          <div className="p-2 rounded-full bg-primary/10 text-primary mr-4">
            <Building className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-medium">Headquarters</h3>
            <p className="text-sm text-muted-foreground mt-1">Visit our main office</p>
            <address className="not-italic text-sm mt-1">
              1234 Innovation Drive
              <br />
              San Francisco, CA 94103
              <br />
              United States
            </address>
          </div>
        </div>
      </div>

      {/* Social Links Component */}
      <SocialLinks />
    </motion.div>
  );
}
