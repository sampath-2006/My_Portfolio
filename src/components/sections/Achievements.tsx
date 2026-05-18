"use client";

import { motion } from "framer-motion";
import { Target, Briefcase, GraduationCap, Lightbulb } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { ACHIEVEMENTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Achievements() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } },
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "target": return <Target size={32} />;
      case "briefcase": return <Briefcase size={32} />;
      case "graduation-cap": return <GraduationCap size={32} />;
      case "lightbulb": return <Lightbulb size={32} />;
      default: return <Target size={32} />;
    }
  };

  const getColorClass = (index: number) => {
    const colors = ["cyan", "purple", "magenta", "blue"] as const;
    return colors[index % colors.length];
  };

  return (
    <section id="achievements" className="section-container relative">
      <SectionHeading
        title="Key Milestones"
        subtitle="Significant accomplishments and recognition throughout my academic and professional journey."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {ACHIEVEMENTS.map((achievement, index) => {
          const color = getColorClass(index);
          
          return (
            <motion.div key={achievement.id} variants={itemVariants} className="h-full">
              <GlassCard 
                glowColor={color} 
                className="h-full flex flex-col items-center text-center p-8 group relative overflow-hidden"
              >
                {/* Background Number */}
                <div className="absolute -top-4 -right-4 text-9xl font-black text-white/[0.02] select-none pointer-events-none group-hover:scale-110 transition-transform duration-500">
                  {index + 1}
                </div>

                <div className={cn(
                  "w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg rotate-3 group-hover:-rotate-3 transition-transform duration-300",
                  color === "cyan" && "bg-neon-cyan/20 text-neon-cyan shadow-neon-cyan/20 border border-neon-cyan/30",
                  color === "purple" && "bg-neon-purple/20 text-neon-purple shadow-neon-purple/20 border border-neon-purple/30",
                  color === "magenta" && "bg-neon-magenta/20 text-neon-magenta shadow-neon-magenta/20 border border-neon-magenta/30",
                  color === "blue" && "bg-neon-blue/20 text-neon-blue shadow-neon-blue/20 border border-neon-blue/30"
                )}>
                  {getIcon(achievement.icon)}
                </div>
                
                {achievement.metric && (
                  <h3 className={cn(
                    "text-3xl font-bold mb-2",
                    color === "cyan" && "text-neon-cyan",
                    color === "purple" && "text-neon-purple",
                    color === "magenta" && "text-neon-magenta",
                    color === "blue" && "text-neon-blue"
                  )}>
                    {achievement.metric}
                  </h3>
                )}
                
                <h4 className="text-lg font-bold text-white mb-3 leading-tight">{achievement.title}</h4>
                <p className="text-text-secondary text-sm leading-relaxed mt-auto">
                  {achievement.description}
                </p>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
