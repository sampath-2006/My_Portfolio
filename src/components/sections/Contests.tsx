"use client";

import { motion } from "framer-motion";
import { Trophy, ExternalLink } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { CONTESTS } from "@/lib/constants";
import { NeonButton } from "@/components/ui/NeonButton";

export default function Contests() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, type: "spring" as const, stiffness: 100 } },
  };

  return (
    <section id="contests" className="section-container relative">
      <SectionHeading
        title="Contests & Hackathons"
        subtitle="Competitive programming, data science challenges, and hackathon participations."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {CONTESTS.map((contest, index) => {
          const glowColor = index % 2 === 0 ? "magenta" : "cyan";
          
          return (
            <motion.div key={contest.id} variants={itemVariants} className="h-full">
              <GlassCard hoverEffect glowColor={glowColor} className="h-full flex flex-col group p-6 md:p-8">
                
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${
                    glowColor === "magenta" 
                      ? "bg-neon-magenta/10 border-neon-magenta/30 text-neon-magenta shadow-[0_0_15px_rgba(255,0,255,0.2)]" 
                      : "bg-neon-cyan/10 border-neon-cyan/30 text-neon-cyan shadow-[0_0_15px_rgba(0,245,255,0.2)]"
                  }`}>
                    <Trophy size={24} />
                  </div>
                  <Badge variant="outline" className="uppercase tracking-wider text-[10px]">
                    {contest.platform}
                  </Badge>
                </div>

                <h3 className={`text-xl font-bold text-white mb-3 leading-tight transition-colors ${
                  glowColor === "magenta" ? "group-hover:text-neon-magenta" : "group-hover:text-neon-cyan"
                }`}>
                  {contest.title}
                </h3>
                
                <p className="text-text-secondary text-sm mb-6 flex-grow">
                  {contest.description}
                </p>

                {contest.rank && (
                  <div className="mb-6 flex items-center gap-2">
                    <span className="text-xs text-text-muted uppercase tracking-wider">Rank / Result:</span>
                    <span className="text-sm font-semibold text-white">{contest.rank}</span>
                  </div>
                )}

                <div className="mt-auto pt-4 border-t border-white/10 flex gap-3">
                  {contest.githubUrl && (
                    <a href={contest.githubUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <NeonButton variant="outline" size="sm" className="w-full">
                        <Github size={16} />
                        <span className="ml-2">Code</span>
                      </NeonButton>
                    </a>
                  )}
                  {contest.link && (
                    <a href={contest.link} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <NeonButton variant="primary" glowColor={glowColor} size="sm" className="w-full">
                        <ExternalLink size={16} />
                        <span className="ml-2">View</span>
                      </NeonButton>
                    </a>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
