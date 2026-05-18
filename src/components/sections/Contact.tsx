"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, AlertCircle, Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { PERSONAL_INFO } from "@/lib/constants";
import { submitContactForm } from "@/lib/supabase";
import { cn } from "@/lib/utils";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("loading");
    
    try {
      // Direct Supabase submission for client-side
      // For a more secure approach, you'd send to a Next.js API route first
      const response = await submitContactForm(formData);
      
      if (response.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error: any) {
      console.error(error);
      setStatus("error");
      setErrorMessage(error.message || "An error occurred while sending your message.");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="section-container relative">
      <SectionHeading
        title="Get In Touch"
        subtitle="Have a question or want to work together? Leave a message and I'll get back to you as soon as possible."
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
        {/* Contact Info Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-2"
        >
          <GlassCard glowColor="purple" className="h-full flex flex-col">
            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
            <p className="text-text-secondary mb-8">
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="space-y-6 mt-auto">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-neon-cyan shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-text-muted text-sm uppercase tracking-wider font-semibold">Email</p>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-white hover:text-neon-cyan transition-colors">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-neon-magenta shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-text-muted text-sm uppercase tracking-wider font-semibold">Location</p>
                  <p className="text-white">NIT Durgapur, West Bengal, India</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-neon-purple shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-text-muted text-sm uppercase tracking-wider font-semibold">Phone</p>
                  <p className="text-white">+91 8790132894</p>
                </div>
              </div>
            </div>
            
            {/* Abstract decorative graphic */}
            <div className="mt-12 h-32 w-full rounded-xl bg-gradient-to-r from-neon-purple/10 via-neon-cyan/10 to-transparent border border-white/5 relative overflow-hidden">
              <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent shadow-[0_0_10px_#00f5ff]" />
              <div className="absolute top-1/4 left-1/4 w-12 h-12 rounded-full border border-neon-purple/30 animate-ping" style={{ animationDuration: '3s' }} />
              <div className="absolute bottom-1/4 right-1/4 w-8 h-8 rounded-full border border-neon-cyan/30 animate-ping" style={{ animationDuration: '2s', animationDelay: '1s' }} />
            </div>
          </GlassCard>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-3"
        >
          <GlassCard glowColor="cyan" className="h-full p-8 md:p-10">
            <h3 className="text-2xl font-bold text-white mb-6">Send Me a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-text-secondary">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-bg-primary/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-text-secondary">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-bg-primary/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-text-secondary">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-bg-primary/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all resize-y min-h-[120px]"
                  placeholder="Hello, I'd like to talk about..."
                />
              </div>

              {/* Status Messages */}
              {status === "success" && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-neon-green bg-neon-green/10 border border-neon-green/20 p-3 rounded-lg text-sm"
                >
                  <CheckCircle size={16} />
                  Message sent successfully! I'll be in touch soon.
                </motion.div>
              )}
              
              {status === "error" && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-red-400 bg-red-400/10 border border-red-400/20 p-3 rounded-lg text-sm"
                >
                  <AlertCircle size={16} />
                  {errorMessage}
                </motion.div>
              )}

              <NeonButton 
                type="submit" 
                variant="primary" 
                glowColor="cyan" 
                fullWidth 
                disabled={status === "loading" || status === "success"}
                className={cn(
                  status === "loading" && "opacity-70 cursor-not-allowed",
                  status === "success" && "bg-neon-green text-bg-primary shadow-[0_0_15px_rgba(0,255,136,0.4)]"
                )}
              >
                {status === "loading" ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full border-2 border-bg-primary border-t-transparent animate-spin" />
                    Sending...
                  </div>
                ) : status === "success" ? (
                  <div className="flex items-center gap-2">
                    <CheckCircle size={18} />
                    Sent
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Send size={18} />
                    Send Message
                  </div>
                )}
              </NeonButton>
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
