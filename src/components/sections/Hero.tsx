"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/constants";
import { NeonButton } from "@/components/ui/NeonButton";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-block"
          >
            <span className="px-3 py-1 rounded-full border border-neon-cyan/30 bg-neon-cyan/10 text-neon-cyan text-sm font-medium tracking-wide">
              Hello World, I am
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tighter"
          >
            <span className="text-white block mb-2">{PERSONAL_INFO.name}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-[40px] md:h-[60px] mb-6 flex justify-center items-center"
          >
            {/* Simple CSS animation for role text */}
            <h2 className="text-2xl md:text-4xl font-semibold gradient-text-accent animate-pulse">
              {PERSONAL_INFO.role}
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            {PERSONAL_INFO.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="#projects" className="w-full sm:w-auto">
              <NeonButton variant="primary" glowColor="cyan" size="lg" fullWidth>
                View Projects
                <ArrowRight size={18} />
              </NeonButton>
            </a>
            
            <a href="/cv_off_campus.pdf" target="_blank" className="w-full sm:w-auto">
              <NeonButton variant="outline" glowColor="cyan" size="lg" fullWidth>
                Download Resume
                <Download size={18} />
              </NeonButton>
            </a>
            
            <a href="#contact" className="w-full sm:w-auto">
              <NeonButton variant="ghost" size="lg" fullWidth>
                Contact Me
                <Mail size={18} />
              </NeonButton>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center text-text-muted">
        <span className="text-xs uppercase tracking-widest mb-2">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-text-muted to-transparent" />
      </div>
      
      {/* Background glow shapes */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-neon-purple/20 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-neon-cyan/20 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse" style={{ animationDelay: "1s" }} />
    </section>
  );
}
