"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ExternalLink, ChevronRight } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { NeonButton } from "@/components/ui/NeonButton";
import { PROJECTS, PROJECT_CATEGORIES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Projects() {
  const [filter, setFilter] = useState("all");

  const filteredProjects = PROJECTS.filter(
    (project) => filter === "all" || project.category === filter
  );

  return (
    <section id="projects" className="section-container relative">
      <SectionHeading
        title="Featured Projects"
        subtitle="A showcase of my technical expertise in machine learning, full-stack development, and generative AI."
      />

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {PROJECT_CATEGORIES.map((category) => {
          const isActive = filter === category.key;
          return (
            <button
              key={category.key}
              onClick={() => setFilter(category.key)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300",
                isActive
                  ? "bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/50 shadow-[0_0_15px_rgba(0,245,255,0.2)]"
                  : "bg-white/5 text-text-secondary border border-white/10 hover:bg-white/10 hover:text-white"
              )}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="h-full"
            >
              <GlassCard
                glowColor={project.category === "ai-ml" ? "purple" : project.category === "full-stack" ? "cyan" : "magenta"}
                className="h-full flex flex-col group p-0 overflow-hidden"
              >
                {/* Image or Placeholder */}
                <div className="relative w-full h-48 overflow-hidden bg-bg-secondary border-b border-white/5">
                  {project.imageUrl && (
                    <Image 
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-primary to-transparent z-10 pointer-events-none" />
                  
                  {/* Abstract Background based on category */}
                  <div className={cn(
                    "absolute inset-0 opacity-40 group-hover:scale-110 transition-transform duration-700",
                    project.category === "ai-ml" && "bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neon-purple/40 via-bg-primary to-bg-primary",
                    project.category === "full-stack" && "bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neon-cyan/40 via-bg-primary to-bg-primary",
                    project.category === "nlp" && "bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neon-magenta/40 via-bg-primary to-bg-primary",
                    project.category === "other" && "bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neon-blue/40 via-bg-primary to-bg-primary"
                  )}>
                    {/* Grid Pattern overlay */}
                    <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
                  </div>
                  
                  <div className="absolute bottom-4 left-6 z-20">
                    <Badge variant="glow" color={project.category === "ai-ml" ? "purple" : project.category === "full-stack" ? "cyan" : "magenta"}>
                      {PROJECT_CATEGORIES.find(c => c.key === project.category)?.label || "Project"}
                    </Badge>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-neon-cyan transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-text-secondary text-sm mb-6 flex-grow line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="space-y-4 mt-auto">
                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.slice(0, 4).map(tech => (
                        <span key={tech} className="text-xs font-mono text-text-muted">
                          #{tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="text-xs font-mono text-text-muted">+{project.techStack.length - 4} more</span>
                      )}
                    </div>
                    
                    {/* Actions */}
                    <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                          <NeonButton variant="outline" size="sm" className="w-full">
                            <Github size={16} />
                            <span className="ml-2">Code</span>
                          </NeonButton>
                        </a>
                      )}
                      
                      {project.liveUrl ? (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                          <NeonButton variant="primary" glowColor="cyan" size="sm" className="w-full">
                            <ExternalLink size={16} />
                            <span className="ml-2">Live Demo</span>
                          </NeonButton>
                        </a>
                      ) : (
                        <NeonButton
                          variant="ghost"
                          size="sm"
                          className="flex-1 justify-between group-hover:text-neon-cyan"
                          onClick={() => {
                            // In a full implementation, this would open a modal with details
                            alert(`Details for ${project.title}`);
                          }}
                        >
                          <span>Details</span>
                          <ChevronRight size={16} />
                        </NeonButton>
                      )}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
