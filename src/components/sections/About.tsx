"use client";

import { motion } from "framer-motion";
import { GraduationCap, BrainCircuit, Terminal, Code2, Database } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { PERSONAL_INFO } from "@/lib/constants";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="about" className="section-container relative">
      <SectionHeading
        title="About Me"
        subtitle="Bridging the gap between intelligent algorithms and scalable full-stack solutions."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {/* Profile Info */}
        <motion.div variants={itemVariants} className="lg:col-span-1">
          <GlassCard glowColor="purple" borderGlow className="h-full flex flex-col">
            <div className="relative w-full aspect-square mb-6 rounded-xl overflow-hidden group">
              {/* Fallback avatar if no image */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/20 to-neon-cyan/20 flex items-center justify-center border border-white/10 group-hover:border-neon-purple/50 transition-colors">
                <Terminal size={64} className="text-neon-purple opacity-50 group-hover:scale-110 transition-transform duration-500" />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent opacity-60" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">{PERSONAL_INFO.name}</h3>
            <p className="text-neon-cyan mb-4 font-mono text-sm">{PERSONAL_INFO.education.degree}</p>
            
            <p className="text-text-secondary text-sm leading-relaxed flex-grow">
              I am a driven Computer Science student with a deep passion for building intelligent systems and robust applications. My journey involves exploring the depths of machine learning algorithms while mastering modern web development frameworks to create complete, impactful solutions.
            </p>
          </GlassCard>
        </motion.div>

        {/* Education & Stats */}
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <GlassCard hoverEffect glowColor="cyan" className="text-center p-6">
              <h4 className="text-4xl font-bold gradient-text mb-2">
                <AnimatedCounter value={PERSONAL_INFO.stats.projects} suffix="+" />
              </h4>
              <p className="text-text-secondary text-sm uppercase tracking-wider">Projects Built</p>
            </GlassCard>
            <GlassCard hoverEffect glowColor="magenta" className="text-center p-6">
              <h4 className="text-4xl font-bold gradient-text-secondary mb-2">
                <AnimatedCounter value={PERSONAL_INFO.stats.skills} suffix="+" />
              </h4>
              <p className="text-text-secondary text-sm uppercase tracking-wider">Tech Skills</p>
            </GlassCard>
            <GlassCard hoverEffect glowColor="purple" className="text-center p-6">
              <h4 className="text-4xl font-bold gradient-text-accent mb-2">
                <AnimatedCounter value={PERSONAL_INFO.stats.experience} />
              </h4>
              <p className="text-text-secondary text-sm uppercase tracking-wider">Internships</p>
            </GlassCard>
          </div>

          <GlassCard borderGlow>
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="text-neon-purple" size={24} />
              <h3 className="text-xl font-bold text-white">Education</h3>
            </div>
            
            <div className="relative pl-8 border-l border-white/10 pb-4">
              <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-neon-purple shadow-[0_0_10px_#8b5cf6]" />
              <h4 className="text-lg font-semibold text-white">{PERSONAL_INFO.education.institution}</h4>
              <p className="text-neon-cyan text-sm mb-2">{PERSONAL_INFO.education.degree}</p>
              <div className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-text-secondary mb-3">
                {PERSONAL_INFO.education.period}
              </div>
              <p className="text-text-secondary text-sm">
                Pursuing comprehensive studies in computer science, algorithm design, data structures, and advanced mathematics, providing a strong theoretical foundation for practical AI implementations.
              </p>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center gap-3 mb-6">
              <BrainCircuit className="text-neon-cyan" size={24} />
              <h3 className="text-xl font-bold text-white">Core Interests</h3>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {PERSONAL_INFO.interests.map((interest, idx) => (
                <span 
                  key={idx}
                  className="px-4 py-2 rounded-lg bg-bg-primary border border-white/10 text-sm text-text-primary hover:border-neon-cyan/50 hover:text-neon-cyan transition-colors"
                >
                  {interest}
                </span>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </motion.div>
    </section>
  );
}
