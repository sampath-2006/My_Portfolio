"use client";

import { motion } from "framer-motion";
import { GitMerge, GitPullRequest, GitCommit, Code } from "lucide-react";
import { FaGithub as GithubIcon } from "react-icons/fa";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { PERSONAL_INFO } from "@/lib/constants";
import { NeonButton } from "@/components/ui/NeonButton";

export default function GitHub() {
  const username = PERSONAL_INFO.github.split("/").pop() || "sampath-2006";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="github" className="section-container relative">
      <SectionHeading
        title="Open Source Activity"
        subtitle="My code contributions, repositories, and GitHub statistics."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="space-y-6"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-white">
              <GithubIcon size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">@{username}</h3>
              <p className="text-text-secondary text-sm">GitHub Profile Stats</p>
            </div>
          </div>
          <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer">
            <NeonButton variant="outline" glowColor="cyan">
              <GithubIcon size={18} className="mr-2" />
              View Full Profile
            </NeonButton>
          </a>
        </div>

        {/* Top Row: Overall Stats & Languages */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div variants={itemVariants}>
            <GlassCard hoverEffect={false} className="h-full p-4 flex items-center justify-center bg-bg-secondary/50">
              {/* Note: In a real app, you might want to use a proxy to avoid rate limits, or use the GitHub API directly.
                  For this demo, we'll use github-readme-stats which is standard for portfolios. */}
              <img 
                src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=tokyonight&hide_border=true&bg_color=transparent&title_color=00f5ff&icon_color=8b5cf6&text_color=e4e4f7`}
                alt="GitHub Stats" 
                className="w-full max-w-md h-auto"
                loading="lazy"
              />
            </GlassCard>
          </motion.div>

          <motion.div variants={itemVariants}>
            <GlassCard hoverEffect={false} className="h-full p-4 flex items-center justify-center bg-bg-secondary/50">
              <img 
                src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=tokyonight&hide_border=true&bg_color=transparent&title_color=ff00ff&text_color=e4e4f7`}
                alt="Top Languages" 
                className="w-full max-w-md h-auto"
                loading="lazy"
              />
            </GlassCard>
          </motion.div>
        </div>

        {/* Bottom Row: Contribution Graph (Streak) */}
        <motion.div variants={itemVariants}>
          <GlassCard hoverEffect={false} className="w-full overflow-hidden p-4 bg-bg-secondary/50 flex flex-col items-center">
            <h4 className="text-white font-semibold mb-4 w-full text-left ml-4 flex items-center gap-2">
              <GitCommit size={18} className="text-neon-cyan" />
              Contribution Streak
            </h4>
            <div className="w-full overflow-x-auto pb-2 flex justify-center">
              <img 
                src={`https://github-readme-streak-stats.herokuapp.com/?user=${username}&theme=tokyonight&hide_border=true&background=transparent&ring=00f5ff&fire=ff00ff&currStreakNum=e4e4f7`}
                alt="GitHub Streak" 
                className="h-auto min-w-[400px]"
                loading="lazy"
              />
            </div>
          </GlassCard>
        </motion.div>
        
        {/* Abstract code decorative elements */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {[
            { icon: <GitCommit />, label: "Commits", val: "500+" },
            { icon: <GitPullRequest />, label: "PRs", val: "50+" },
            { icon: <GitMerge />, label: "Merged", val: "40+" },
            { icon: <Code />, label: "Repos", val: "30+" },
          ].map((stat, i) => (
            <div key={i} className="glass rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2">
              <div className="text-text-muted">{stat.icon}</div>
              <div className="text-xl font-bold text-white">{stat.val}</div>
              <div className="text-xs text-text-secondary uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
