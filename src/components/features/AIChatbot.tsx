"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User, Sparkles } from "lucide-react";
import { CHATBOT_QA, PERSONAL_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  type: "bot" | "user";
  text: string;
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      type: "bot",
      text: `Hi there! I'm ${PERSONAL_INFO.firstName}'s AI assistant. How can I help you today?`,
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue.trim();
    setInputValue("");

    // Add user message
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), type: "user", text: userText },
    ]);

    setIsTyping(true);

    // Process response (simulate network delay)
    setTimeout(() => {
      let responseText = "I'm not sure about that. Try asking about Sampath's skills, projects, education, or experience!";
      
      const lowerInput = userText.toLowerCase();
      
      // Simple keyword matching algorithm
      let maxMatches = 0;
      let bestMatch = null;
      
      for (const qa of CHATBOT_QA) {
        let matches = 0;
        for (const keyword of qa.keywords) {
          if (lowerInput.includes(keyword)) {
            matches++;
          }
        }
        
        if (matches > maxMatches) {
          maxMatches = matches;
          bestMatch = qa.answer;
        }
      }
      
      if (bestMatch) {
        responseText = bestMatch;
      }

      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), type: "bot", text: responseText },
      ]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000); // 1-2 second delay
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        className={cn(
          "chatbot-bubble w-14 h-14 rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-transform z-50",
          isOpen ? "bg-bg-tertiary border border-white/10" : "bg-gradient-to-r from-neon-cyan to-neon-purple border-none"
        )}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle AI Assistant"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        
        {/* Unread dot */}
        {!isOpen && messages.length === 1 && (
          <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-bg-primary" />
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9, originY: 1, originX: 1 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 250, damping: 25 }}
            className="fixed bottom-24 right-4 md:right-8 w-[350px] max-w-[calc(100vw-32px)] h-[500px] max-h-[calc(100vh-120px)] glass-card flex flex-col p-0 overflow-hidden z-50 border border-white/10 shadow-2xl"
          >
            {/* Header */}
            <div className="bg-bg-tertiary p-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple flex items-center justify-center">
                  <Bot size={16} className="text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-1">
                    AI Assistant <Sparkles size={12} className="text-neon-cyan" />
                  </h3>
                  <p className="text-xs text-neon-cyan flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" /> Online
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-text-muted hover:text-white transition-colors p-1"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-bg-primary/50 scrollbar-thin">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex max-w-[85%]",
                    msg.type === "user" ? "ml-auto" : "mr-auto"
                  )}
                >
                  <div
                    className={cn(
                      "p-3 rounded-2xl text-sm leading-relaxed relative",
                      msg.type === "user"
                        ? "bg-neon-purple/20 border border-neon-purple/30 text-white rounded-tr-sm"
                        : "bg-white/5 border border-white/10 text-text-primary rounded-tl-sm"
                    )}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex max-w-[85%] mr-auto">
                  <div className="p-4 rounded-2xl rounded-tl-sm bg-white/5 border border-white/10 flex items-center gap-1">
                    <motion.div className="w-1.5 h-1.5 rounded-full bg-neon-cyan" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                    <motion.div className="w-1.5 h-1.5 rounded-full bg-neon-cyan" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                    <motion.div className="w-1.5 h-1.5 rounded-full bg-neon-cyan" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 bg-bg-tertiary border-t border-white/10">
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask about my skills, projects..."
                  className="flex-1 bg-bg-primary border border-white/10 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  className="w-10 h-10 rounded-full bg-neon-cyan/20 border border-neon-cyan/30 text-neon-cyan flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-neon-cyan hover:text-bg-primary transition-colors"
                >
                  <Send size={16} className={cn("ml-[-2px]", inputValue.trim() ? "translate-x-0" : "")} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
