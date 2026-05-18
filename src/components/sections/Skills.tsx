"use client";

import { motion } from "framer-motion";
import { Code, Layers, Brain, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { SKILLS, SKILL_CATEGORIES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "code": return <Code size={20} />;
      case "layers": return <Layers size={20} />;
      case "brain": return <Brain size={20} />;
      case "wrench": return <Wrench size={20} />;
      default: return <Code size={20} />;
    }
  };

  const getGlowColor = (category: string) => {
    switch (category) {
      case "languages": return "cyan";
      case "frameworks": return "magenta";
      case "ai-ml": return "purple";
      case "tools": return "blue";
      default: return "cyan";
    }
  };

  // Duplicate skills for continuous marquee
  const marqueeSkills = [...SKILLS, ...SKILLS];

  return (
    <section id="skills" className="section-container relative">
      <SectionHeading
        title="Technical Arsenal"
        subtitle="Tools, languages, and frameworks I use to bring ideas to life."
      />

      {/* Infinite Marquee */}
      <div className="relative w-full overflow-hidden flex bg-bg-secondary/30 py-6 mb-16 border-y border-white/5 rounded-2xl">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-bg-primary to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-bg-primary to-transparent z-10" />
        
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
          className="flex whitespace-nowrap gap-8 px-4 items-center"
        >
          {marqueeSkills.map((skill, index) => (
            <div key={`${skill.name}-${index}`} className="flex items-center gap-3 glass px-5 py-2 rounded-full border border-white/10 hover:border-white/30 transition-colors">
              <div className={cn(
                "w-2 h-2 rounded-full shadow-[0_0_8px_currentColor]",
                skill.category === "languages" && "text-neon-cyan bg-neon-cyan",
                skill.category === "frameworks" && "text-neon-magenta bg-neon-magenta",
                skill.category === "ai-ml" && "text-neon-purple bg-neon-purple",
                skill.category === "tools" && "text-neon-blue bg-neon-blue"
              )} />
              <span className="font-mono text-sm text-text-secondary hover:text-white transition-colors">{skill.name}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Masonry Grid by Category */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {SKILL_CATEGORIES.map((category) => {
          const categorySkills = SKILLS.filter(s => s.category === category.key);
          const glowColor = getGlowColor(category.key);
          
          return (
            <motion.div key={category.key} variants={itemVariants}>
              <GlassCard glowColor={glowColor} className="h-full p-6 md:p-8 flex flex-col">
                <div className="flex items-center gap-4 mb-6 pb-4 border-b border-white/5">
                  <div className={cn(
                    "p-3 rounded-xl bg-white/5 border border-white/10",
                    category.key === "languages" && "text-neon-cyan shadow-[0_0_15px_rgba(0,245,255,0.2)]",
                    category.key === "frameworks" && "text-neon-magenta shadow-[0_0_15px_rgba(255,0,255,0.2)]",
                    category.key === "ai-ml" && "text-neon-purple shadow-[0_0_15px_rgba(139,92,246,0.2)]",
                    category.key === "tools" && "text-neon-blue shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                  )}>
                    {getIcon(category.icon)}
                  </div>
                  <h3 className="text-xl font-bold text-white">{category.label}</h3>
                </div>

                <div className="flex-1 grid grid-cols-1 gap-4">
                  {categorySkills.map(skill => (
                    <div key={skill.name} className="flex flex-col gap-2 group">
                      <div className="flex justify-between items-center">
                        <span className="text-text-secondary group-hover:text-white transition-colors">{skill.name}</span>
                        <span className="text-xs font-mono text-text-muted">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                          className={cn(
                            "h-full rounded-full shadow-[0_0_10px_currentColor]",
                            category.key === "languages" && "bg-neon-cyan text-neon-cyan",
                            category.key === "frameworks" && "bg-neon-magenta text-neon-magenta",
                            category.key === "ai-ml" && "bg-neon-purple text-neon-purple",
                            category.key === "tools" && "bg-neon-blue text-neon-blue"
                          )}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
