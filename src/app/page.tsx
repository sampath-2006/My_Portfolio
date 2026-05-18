"use client";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Contests from "@/components/sections/Contests";
import Achievements from "@/components/sections/Achievements";
import GitHub from "@/components/sections/GitHub";
import Certifications from "@/components/sections/Certifications";
import Resume from "@/components/sections/Resume";
import Contact from "@/components/sections/Contact";
import Blog from "@/components/sections/Blog";

export default function Home() {
  return (
    <main className="flex flex-col w-full relative">
      <Hero />
      <div className="relative z-10 bg-bg-primary/90 backdrop-blur-sm">
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contests />
        <Achievements />
        <GitHub />
        <Certifications />
        <Resume />
        <Blog />
        <Contact />
      </div>
    </main>
  );
}
