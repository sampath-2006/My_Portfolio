import { Mail, Heart } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { PERSONAL_INFO, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-bg-tertiary border-t border-white/5 pt-16 pb-8 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-px bg-gradient-to-r from-transparent via-neon-purple to-transparent opacity-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200px] h-[100px] bg-neon-purple/20 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand & Intro */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold gradient-text-accent inline-block">
              {PERSONAL_INFO.name}
            </h3>
            <p className="text-text-secondary max-w-xs">
              {PERSONAL_INFO.tagline}
            </p>
            <div className="flex space-x-4 pt-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-text-secondary hover:text-neon-cyan hover:border-neon-cyan/50 hover:shadow-[0_0_15px_rgba(0,245,255,0.3)] transition-all duration-300 group"
              >
                <FaGithub size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-text-secondary hover:text-neon-blue hover:border-neon-blue/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-300 group"
              >
                <FaLinkedin size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-text-secondary hover:text-neon-magenta hover:border-neon-magenta/50 hover:shadow-[0_0_15px_rgba(255,0,255,0.3)] transition-all duration-300 group"
              >
                <Mail size={20} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
            <ul className="grid grid-cols-2 gap-3">
              {NAV_LINKS.slice(0, 8).map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-text-secondary hover:text-neon-cyan transition-colors text-sm flex items-center group"
                  >
                    <span className="w-0 h-px bg-neon-cyan mr-0 group-hover:w-3 group-hover:mr-2 transition-all duration-300"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Get in Touch</h4>
            <div className="space-y-4 text-text-secondary text-sm">
              <p>
                Currently open for internship and full-time opportunities in AI/ML and Full Stack Development.
              </p>
              <p className="flex items-center text-white/80 hover:text-neon-cyan transition-colors">
                <Mail size={16} className="mr-3 text-neon-cyan" />
                {PERSONAL_INFO.email}
              </p>
              <p className="flex items-center text-white/80">
                <span className="w-4 h-4 mr-3 flex items-center justify-center">📍</span>
                Durgapur, West Bengal, India
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-text-muted text-sm text-center md:text-left mb-4 md:mb-0">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p className="text-text-muted text-sm flex items-center">
            Built with <Heart size={14} className="text-neon-pink mx-1 animate-pulse" /> using Next.js & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
