"use client";

import appLogo from "@/public/next.svg";
import { motion } from "framer-motion";
import { Star, TrendingUp, Users, Zap } from "lucide-react";
import Image from "next/image";

const companies = [
  {
    name: "TechCorp",
    logo: appLogo,
    industry: "Technology",
  },
  {
    name: "CreativeFlow",
    logo: appLogo,
    industry: "Design Agency",
  },
  {
    name: "StartupX",
    logo: appLogo,
    industry: "Startup",
  },
  {
    name: "MediaHub",
    logo: appLogo,
    industry: "Media",
  },
  {
    name: "InnovateNow",
    logo: appLogo,
    industry: "Innovation",
  },
  {
    name: "DigitalFirst",
    logo: appLogo,
    industry: "Digital Marketing",
  },
];

const trustMetrics = [
  {
    icon: Star,
    value: "4.9/5",
    label: "User Rating",
    color: "text-yellow-500",
  },
  {
    icon: Users,
    value: "25K+",
    label: "Active Users",
    color: "text-blue-500",
  },
  {
    icon: TrendingUp,
    value: "127%",
    label: "Growth Rate",
    color: "text-green-500",
  },
  {
    icon: Zap,
    value: "99.9%",
    label: "Uptime",
    color: "text-purple-500",
  },
];

const userAvatars = [
  {
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop",
    name: "Sarah Chen",
    role: "Creative Director",
  },
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop",
    name: "Marcus Rodriguez",
    role: "Content Creator",
  },
  {
    src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&h=150&auto=format&fit=crop",
    name: "Jennifer Park",
    role: "Marketing Manager",
  },
  {
    src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&h=150&auto=format&fit=crop",
    name: "Alex Thompson",
    role: "Entrepreneur",
  },
  {
    src: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=150&h=150&auto=format&fit=crop",
    name: "Rachel Kim",
    role: "Social Media Manager",
  },
];

export function SocialProof() {
  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-b from-background to-accent/5">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-24 h-24 bg-gradient-to-l from-green-500/10 to-blue-500/10 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-full text-sm font-medium text-primary border border-primary/20 mb-6">
            <TrendingUp className="w-4 h-4 mr-2" />
            Trusted by Industry Leaders
          </div>
          <h2 className="text-3xl font-bold mb-4">Join 25,000+ creators who've made the switch</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From solo creators to enterprise teams, see why professionals choose our platform
          </p>
        </motion.div>

        {/* Trust Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
        >
          {trustMetrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/40 hover:border-primary/30 transition-all duration-300"
            >
              <motion.div
                className={`w-12 h-12 rounded-xl ${metric.color.replace("text-", "bg-").replace("500", "500/20")} flex items-center justify-center mx-auto mb-3`}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <metric.icon className={`w-6 h-6 ${metric.color}`} />
              </motion.div>
              <div className="text-2xl font-bold mb-1">{metric.value}</div>
              <div className="text-sm text-muted-foreground">{metric.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* User Avatars with Reviews */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <div className="flex justify-center items-center mb-4">
              <div className="flex -space-x-2">
                {userAvatars.slice(0, 5).map((user, index) => (
                  <motion.div
                    key={user.name}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.1, zIndex: 10 }}
                    className="relative"
                  >
                    <Image
                      src={user.src}
                      alt={user.name}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full border-2 border-background shadow-lg"
                    />
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-blue-500 flex items-center justify-center text-primary-foreground text-sm font-bold border-2 border-background"
                >
                  +20K
                </motion.div>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex justify-center items-center gap-2 mb-2"
            >
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, rotate: -180 }}
                  whileInView={{ opacity: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
                >
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                </motion.div>
              ))}
            </motion.div>
            <p className="text-lg font-medium">
              <span className="text-primary">4.9/5 stars</span> from 1,250+ reviews
            </p>
          </div>
        </motion.div>

        {/* Company Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <h3 className="text-lg font-semibold text-muted-foreground mb-8">
            Trusted by leading companies
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {companies.map((company, index) => (
              <motion.div
                key={company.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="flex items-center justify-center p-4 rounded-lg bg-card/30 backdrop-blur-sm border border-border/20 hover:border-border/40 transition-all duration-300"
              >
                <Image
                  src={company.logo}
                  alt={company.name}
                  width={120}
                  height={40}
                  className="opacity-60 hover:opacity-100 transition-opacity duration-300 filter grayscale hover:grayscale-0"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Live engagement indicator */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-full border border-green-200 dark:border-green-800">
            <div className="relative">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping opacity-75" />
            </div>
            <span className="text-sm font-medium text-green-700 dark:text-green-300">
              247 creators joined in the last 24 hours
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
