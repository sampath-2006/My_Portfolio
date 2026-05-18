"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code, Layers, Brain, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { SKILLS, SKILL_CATEGORIES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>(SKILL_CATEGORIES[0].key);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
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

  const activeSkills = SKILLS.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="section-container relative">
      <SectionHeading
        title="Technical Arsenal"
        subtitle="Tools, languages, and frameworks I use to bring ideas to life."
      />

      <div className="flex flex-col md:flex-row gap-8">
        {/* Category Selector */}
        <div className="md:w-1/4 flex flex-col gap-3">
          {SKILL_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.key;
            return (
              <button
                key={category.key}
                onClick={() => setActiveCategory(category.key)}
                className={cn(
                  "flex items-center gap-3 px-5 py-4 rounded-xl transition-all duration-300 text-left border",
                  isActive 
                    ? "bg-white/10 border-white/20 text-white shadow-[0_0_15px_rgba(255,255,255,0.05)]" 
                    : "bg-transparent border-transparent text-text-secondary hover:bg-white/5 hover:text-white"
                )}
              >
                <div className={cn(
                  "p-2 rounded-lg transition-colors",
                  isActive ? "bg-bg-primary text-neon-cyan" : "bg-white/5 text-text-secondary"
                )}>
                  {getIcon(category.icon)}
                </div>
                <span className="font-medium">{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="md:w-3/4">
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {activeSkills.map((skill) => (
              <motion.div key={skill.name} variants={itemVariants}>
                <GlassCard 
                  glowColor={getGlowColor(skill.category)} 
                  className="p-5 group h-full"
                >
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-lg font-semibold text-white group-hover:text-neon-cyan transition-colors">
                      {skill.name}
                    </h4>
                    <Badge variant="outline" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      {skill.level}%
                    </Badge>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="h-2 w-full bg-bg-primary rounded-full overflow-hidden border border-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                      className={cn(
                        "h-full skill-bar-fill rounded-full",
                        skill.category === "languages" && "bg-neon-cyan",
                        skill.category === "frameworks" && "bg-neon-magenta",
                        skill.category === "ai-ml" && "bg-neon-purple",
                        skill.category === "tools" && "bg-neon-blue",
                      )}
                    />
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
