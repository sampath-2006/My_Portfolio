"use client";

import { motion } from "framer-motion";
import { FileText, Download, Eye } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";

export default function Resume() {
  return (
    <section id="resume" className="section-container relative">
      <SectionHeading
        title="Resume & CV"
        subtitle="Download my full resume for a comprehensive overview of my experience and qualifications."
      />

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard glowColor="purple" borderGlow className="p-1 overflow-hidden">
            <div className="bg-bg-primary/80 backdrop-blur-xl rounded-[calc(var(--radius)-4px)] p-6 md:p-12 flex flex-col items-center justify-center min-h-[400px] border border-white/5 relative overflow-hidden">
              
              {/* Background abstract elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/10 rounded-full blur-[80px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-cyan/10 rounded-full blur-[80px] pointer-events-none" />
              
              <div className="w-24 h-24 md:w-32 md:h-32 mb-8 relative flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-neon-purple to-neon-cyan rounded-3xl opacity-20 animate-pulse" />
                <div className="absolute inset-1 bg-bg-secondary rounded-[20px] flex items-center justify-center border border-white/10 shadow-2xl">
                  <FileText size={48} className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
                </div>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">Ponduru Sampath Kumar - Resume</h3>
              <p className="text-text-secondary text-center max-w-md mb-8">
                Detailed information about my academic background, technical skills, projects, and professional experience.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
                <a href="/cv_off_campus.pdf" target="_blank" className="flex-1">
                  <NeonButton variant="primary" glowColor="cyan" fullWidth>
                    <Download size={18} className="mr-2" />
                    Download PDF
                  </NeonButton>
                </a>
                <a href="/cv_off_campus.pdf" target="_blank" className="flex-1">
                  <NeonButton variant="outline" glowColor="purple" fullWidth>
                    <Eye size={18} className="mr-2" />
                    View Online
                  </NeonButton>
                </a>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
