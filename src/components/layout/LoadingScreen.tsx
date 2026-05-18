"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time (e.g., waiting for fonts/images)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg-primary"
        >
          {/* Logo animation */}
          <div className="relative mb-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-6xl font-bold gradient-text-accent tracking-tighter"
            >
              S<span className="text-white">.</span>
            </motion.div>
            
            {/* Glowing rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-8 rounded-full border border-neon-cyan/20 border-t-neon-cyan"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 rounded-full border border-neon-purple/20 border-b-neon-purple"
            />
          </div>

          {/* Loading text */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center space-x-2 text-text-secondary tracking-widest text-sm uppercase"
          >
            <span>Initializing</span>
            <div className="flex space-x-1">
              <span className="loading-dot w-1.5 h-1.5 rounded-full bg-neon-cyan" />
              <span className="loading-dot w-1.5 h-1.5 rounded-full bg-neon-purple" />
              <span className="loading-dot w-1.5 h-1.5 rounded-full bg-neon-magenta" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
