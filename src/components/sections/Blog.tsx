"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { BLOG_POSTS } from "@/lib/constants";
import { NeonButton } from "@/components/ui/NeonButton";

export default function Blog() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="blog" className="section-container relative">
      <SectionHeading
        title="Insights & Articles"
        subtitle="Thoughts, tutorials, and technical deep-dives into machine learning and software engineering."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10"
      >
        {BLOG_POSTS.map((post, index) => {
          const glowColor = index % 3 === 0 ? "cyan" : index % 3 === 1 ? "purple" : "magenta";
          
          return (
            <motion.div key={post.id} variants={itemVariants} className="h-full">
              <GlassCard hoverEffect glowColor={glowColor} className="h-full flex flex-col p-6">
                <div className="flex items-center justify-between mb-4 text-xs text-text-muted">
                  <span className="flex items-center gap-1"><BookOpen size={14} /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> {post.readTime}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 leading-tight group-hover:text-neon-cyan transition-colors line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-text-secondary text-sm mb-6 flex-grow line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="mt-auto space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map(tag => (
                      <Badge key={tag} variant="outline">{tag}</Badge>
                    ))}
                  </div>
                  
                  <div className="pt-4 border-t border-white/5">
                    <button className="text-sm font-medium text-white flex items-center group/btn hover:text-neon-cyan transition-colors">
                      Read Article 
                      <ArrowRight size={14} className="ml-1 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="flex justify-center">
        <NeonButton variant="outline" glowColor="cyan">
          View All Posts <ArrowRight size={16} className="ml-2" />
        </NeonButton>
      </div>
    </section>
  );
}
