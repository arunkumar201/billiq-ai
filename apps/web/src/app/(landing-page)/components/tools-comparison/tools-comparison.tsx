"use client";

import { Button } from "@billiq/ui/button";
import { Card, CardContent } from "@billiq/ui/card";
import { Sparkles } from "@billiq/ui/components/ui/colorful-theme";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Camera,
  Check,
  DollarSign,
  Image,
  Mic,
  Palette,
  Shield,
  Users,
  Video,
  X,
  Zap,
} from "lucide-react";
import Link from "next/link";

const toolsToReplace = [
  {
    name: "Midjourney Pro",
    icon: Image,
    price: "$60/mo",
    color: "from-purple-500 to-pink-500",
    features: ["Image Generation", "Art Creation", "Logo Design"],
  },
  {
    name: "Runway Pro",
    icon: Video,
    price: "$95/mo",
    color: "from-blue-500 to-cyan-500",
    features: ["Video Creation", "AI Editing", "Motion Graphics"],
  },
  {
    name: "ElevenLabs Pro",
    icon: Mic,
    price: "$99/mo",
    color: "from-green-500 to-emerald-500",
    features: ["Voice Cloning", "Text-to-Speech", "Audio Generation"],
  },
  {
    name: "ChatGPT Plus",
    icon: Bot,
    price: "$20/mo",
    color: "from-orange-500 to-red-500",
    features: ["AI Writing", "Code Generation", "Analysis"],
  },
  {
    name: "Others",
    icon: Palette,
    price: "$50+/mo",
    color: "from-gray-500 to-slate-500",
    features: ["Design Tools", "Analytics", "Automation"],
  },
];

const billiqFeatures = [
  {
    icon: Image,
    title: "Professional Image Studio",
    description: "All Midjourney, DALL-E & Stable Diffusion models",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Video,
    title: "Video Creation Suite",
    description: "Advanced video AI with editing & avatars",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Mic,
    title: "Voice & Audio Studio",
    description: "Voice cloning in 50+ languages",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Bot,
    title: "Smart Agent Builder",
    description: "Custom AI assistants & automation",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 compliance & data protection",
    color: "from-indigo-500 to-purple-500",
  },
  {
    icon: Zap,
    title: "Unified Workflow",
    description: "All tools connected in one dashboard",
    color: "from-yellow-500 to-orange-500",
  },
];

export function ToolsComparison() {
  const totalOldPrice = toolsToReplace.reduce(
    (sum, tool) => sum + Number.parseInt(tool.price.replace(/[^\d]/g, "")),
    0,
  );

  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-b from-background via-background/95 to-accent/5">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 -left-20 w-96 h-96 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-20 -right-20 w-80 h-80 bg-gradient-to-tl from-green-500/5 to-blue-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
            rotate: [360, 270, 360],
          }}
          transition={{
            duration: 12,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 3,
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
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-full text-sm font-medium text-red-600 dark:text-red-400 border border-red-500/20 mb-6">
            <DollarSign className="w-4 h-4 mr-2" />
            Stop Overpaying for Multiple Tools
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Replace 5+ AI Subscriptions
            </span>
            <br />
            <span className="bg-gradient-to-r from-primary via-blue-500 to-purple-500 bg-clip-text text-transparent">
              with One Powerful Platform
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Why juggle multiple AI subscriptions when you can get everything in one place? Save
            money, time, and the hassle of switching between tools.
          </p>
        </motion.div>

        {/* Before vs After Comparison */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* BEFORE - Multiple Tools */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center px-4 py-2 bg-red-500/10 rounded-full text-red-600 dark:text-red-400 font-semibold mb-4">
                <X className="w-4 h-4 mr-2" />
                BEFORE: The Old Way
              </div>
              <h3 className="text-2xl font-bold mb-2">Multiple Subscriptions</h3>
              <p className="text-muted-foreground">Juggling 5+ different platforms</p>
            </div>

            <div className="space-y-4">
              {toolsToReplace.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="group"
                >
                  <Card className="border-red-200 dark:border-red-800 bg-red-50/50 dark:bg-red-900/10 hover:shadow-md transition-all duration-300">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 rounded-lg bg-gradient-to-r ${tool.color} p-2 flex items-center justify-center`}
                          >
                            <tool.icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{tool.name}</h4>
                            <div className="flex gap-1 text-xs text-muted-foreground">
                              {tool.features.map((feature, i) => (
                                <span key={i}>
                                  {feature}
                                  {i < tool.features.length - 1 ? " • " : ""}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-red-600 dark:text-red-400">
                            {tool.price}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Total cost */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-6 p-4 bg-red-100 dark:bg-red-900/20 rounded-xl border-2 border-red-200 dark:border-red-800"
            >
              <div className="text-center">
                <div className="text-sm text-red-600 dark:text-red-400 font-medium mb-1">
                  Total Monthly Cost
                </div>
                <div className="text-3xl font-bold text-red-600 dark:text-red-400">
                  ${totalOldPrice}/mo
                </div>
                <div className="text-sm text-red-500 dark:text-red-400 mt-1">
                  ${totalOldPrice * 12}/year
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* VS Arrow */}
          <div className="hidden lg:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="w-16 h-16 bg-gradient-to-r from-primary to-blue-500 rounded-full flex items-center justify-center shadow-lg"
            >
              <ArrowRight className="w-8 h-8 text-white" />
            </motion.div>
          </div>

          {/* AFTER - BilliqAI */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center px-4 py-2 bg-green-500/10 rounded-full text-green-600 dark:text-green-400 font-semibold mb-4">
                <Check className="w-4 h-4 mr-2" />
                AFTER: The Smart Way
              </div>
              <h3 className="text-2xl font-bold mb-2">One Platform</h3>
              <p className="text-muted-foreground">Everything you need in one place</p>
            </div>

            <div className="space-y-4">
              {billiqFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="group"
                >
                  <Card className="border-green-200 dark:border-green-800 bg-green-50/50 dark:bg-green-900/10 hover:shadow-md transition-all duration-300 hover:border-green-300 dark:hover:border-green-700">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-lg bg-gradient-to-r ${feature.color} p-2 flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}
                        >
                          <feature.icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                            {feature.title}
                          </h4>
                          <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                        <Check className="w-5 h-5 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* BilliqAI cost */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-6 p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border-2 border-green-200 dark:border-green-800"
            >
              <div className="text-center">
                <div className="text-sm text-green-600 dark:text-green-400 font-medium mb-1">
                  BilliqAI Professional
                </div>
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">$79/mo</div>
                <div className="text-sm text-green-500 dark:text-green-400 mt-1">
                  $790/year (Save $2,100+)
                </div>
                <div className="inline-flex items-center gap-2 mt-3 px-3 py-1 bg-green-500/10 rounded-full text-xs font-medium text-green-600 dark:text-green-400">
                  <Zap className="w-3 h-3" />
                  73% Less than separate tools
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Savings Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex flex-col items-center p-8 bg-gradient-to-r from-primary/5 via-blue-500/5 to-purple-500/5 rounded-2xl border border-primary/20 backdrop-blur-sm max-w-md mx-auto">
            <div className="w-16 h-16 bg-gradient-to-r from-primary to-blue-500 rounded-full flex items-center justify-center mb-4">
              <DollarSign className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Save ${totalOldPrice - 79}/month</h3>
            <p className="text-muted-foreground mb-4">
              That's ${(totalOldPrice - 79) * 12}/year you can invest back into your business
            </p>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1 text-green-500">
                <Users className="w-4 h-4" />
                <span>25,000+ users</span>
              </div>
              <div className="flex items-center gap-1 text-blue-500">
                <Shield className="w-4 h-4" />
                <span>Enterprise ready</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold mb-4">Ready to make the switch?</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of creators who've simplified their workflow and saved money with
            BilliqAI
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              asChild
              className="bg-gradient-to-r from-primary to-blue-500 hover:from-primary/90 hover:to-blue-500/90 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Link href="/auth/sign-up" className="flex items-center gap-2">
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="border-2 border-border hover:border-primary/30 font-semibold px-8 py-4 rounded-lg"
            >
              <Link href="/features" className="flex items-center gap-2">
                <Camera className="w-4 h-4" />
                See All Features
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
