"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { EXPERIENCES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="experience" className="section-container relative">
      <SectionHeading
        title="Professional Journey"
        subtitle="Where I've applied my skills to solve real-world problems."
      />

      <div className="max-w-4xl mx-auto">
        <div className="relative pl-8 md:pl-0">
          {/* Vertical Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neon-purple/50 to-transparent md:-translate-x-1/2" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12"
          >
            {EXPERIENCES.map((exp, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <motion.div 
                  key={exp.id} 
                  variants={itemVariants}
                  className={cn(
                    "relative flex flex-col md:flex-row",
                    isEven ? "md:flex-row-reverse" : ""
                  )}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-[-8px] md:left-1/2 md:-translate-x-1/2 top-6 w-4 h-4 rounded-full bg-bg-primary border-2 border-neon-purple shadow-[0_0_10px_#8b5cf6] z-10" />

                  {/* Content Card */}
                  <div className={cn(
                    "w-full md:w-[45%]",
                    isEven ? "md:pl-12" : "md:pr-12"
                  )}>
                    <GlassCard 
                      glowColor="purple" 
                      borderGlow 
                      className="group hover:border-neon-purple/50"
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-2">
                        <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-neon-purple transition-colors">
                            {exp.role}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Briefcase size={14} className="text-neon-cyan" />
                            <span className="text-neon-cyan font-medium text-sm">{exp.company}</span>
                            <span className="text-text-muted text-sm">•</span>
                            <span className="text-text-secondary text-sm">{exp.type}</span>
                          </div>
                        </div>
                        <Badge variant="outline" className="flex items-center gap-1.5 whitespace-nowrap">
                          <Calendar size={12} />
                          {exp.period}
                        </Badge>
                      </div>

                      <p className="text-text-secondary text-sm mb-5 leading-relaxed">
                        {exp.description}
                      </p>

                      <div className="space-y-3 mb-6">
                        <h4 className="text-sm font-semibold text-white/80 uppercase tracking-wider">Key Highlights</h4>
                        <ul className="space-y-2">
                          {exp.highlights.map((highlight, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-text-secondary">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neon-purple flex-shrink-0" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                        {exp.techStack.map(tech => (
                          <span key={tech} className="text-xs font-mono text-neon-cyan bg-neon-cyan/5 px-2 py-1 rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </GlassCard>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
