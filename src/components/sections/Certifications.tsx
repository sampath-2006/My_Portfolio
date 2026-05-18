"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { CERTIFICATIONS } from "@/lib/constants";
import { NeonButton } from "@/components/ui/NeonButton";

export default function Certifications() {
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
    <section id="certifications" className="section-container relative">
      <SectionHeading
        title="Licenses & Certifications"
        subtitle="Continuous learning and professional validation in specialized domains."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {CERTIFICATIONS.map((cert) => (
          <motion.div key={cert.id} variants={itemVariants} className="h-full">
            <GlassCard hoverEffect glowColor="blue" className="h-full flex flex-col group relative overflow-hidden p-0">
              {/* Top Banner Glow */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-neon-blue via-neon-cyan to-neon-purple opacity-70 group-hover:opacity-100 transition-opacity" />
              
              <div className="p-6 md:p-8 flex flex-col h-full z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-neon-blue/10 border border-neon-blue/30 flex items-center justify-center text-neon-cyan shadow-[0_0_15px_rgba(59,130,246,0.2)] group-hover:scale-110 transition-transform duration-300">
                    <Award size={24} />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-white/5 text-text-secondary border border-white/10">
                    <ShieldCheck size={12} className="text-neon-cyan" />
                    Verified
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-neon-cyan transition-colors">
                  {cert.title}
                </h3>
                
                <div className="flex items-center justify-between mb-6">
                  <p className="text-text-secondary font-medium">{cert.issuer}</p>
                  <p className="text-text-muted text-sm font-mono">{cert.date}</p>
                </div>

                <div className="mt-auto pt-4 border-t border-white/10">
                  <p className="text-xs text-text-muted uppercase tracking-wider mb-3">Skills Gained</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {cert.skills.map(skill => (
                      <span key={skill} className="text-xs px-2 py-1 rounded bg-white/5 text-text-secondary border border-white/5">
                        {skill}
                      </span>
                    ))}
                  </div>
                  
                  {cert.credentialUrl && (
                    <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-neon-cyan hover:text-white transition-colors">
                      Show Credential <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
