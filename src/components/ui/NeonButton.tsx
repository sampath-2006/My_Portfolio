import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface NeonButtonProps extends Omit<HTMLMotionProps<"button">, "ref" | "children"> {
  children?: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  glowColor?: "cyan" | "purple" | "magenta" | "blue";
  fullWidth?: boolean;
}

export const NeonButton = forwardRef<HTMLButtonElement, NeonButtonProps>(
  (
    {
      children,
      className,
      variant = "primary",
      size = "md",
      glowColor = "cyan",
      fullWidth = false,
      ...props
    },
    ref
  ) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "relative inline-flex items-center justify-center font-medium transition-all duration-300 rounded-lg overflow-hidden group",
          fullWidth && "w-full",
          size === "sm" && "px-4 py-2 text-sm",
          size === "md" && "px-6 py-3 text-base",
          size === "lg" && "px-8 py-4 text-lg",
          
          // Primary (Solid Neon)
          variant === "primary" && glowColor === "cyan" && "bg-neon-cyan text-bg-primary shadow-[0_0_15px_rgba(0,245,255,0.4)] hover:shadow-[0_0_25px_rgba(0,245,255,0.6)]",
          variant === "primary" && glowColor === "purple" && "bg-neon-purple text-white shadow-[0_0_15px_rgba(139,92,246,0.4)] hover:shadow-[0_0_25px_rgba(139,92,246,0.6)]",
          variant === "primary" && glowColor === "magenta" && "bg-neon-magenta text-white shadow-[0_0_15px_rgba(255,0,255,0.4)] hover:shadow-[0_0_25px_rgba(255,0,255,0.6)]",
          
          // Secondary (Glass)
          variant === "secondary" && "glass text-white hover:bg-white/10",
          variant === "secondary" && glowColor === "cyan" && "hover:border-neon-cyan hover:text-neon-cyan",
          variant === "secondary" && glowColor === "purple" && "hover:border-neon-purple hover:text-neon-purple",
          
          // Outline
          variant === "outline" && "bg-transparent border border-white/20 text-white hover:bg-white/5",
          variant === "outline" && glowColor === "cyan" && "hover:border-neon-cyan hover:shadow-[inset_0_0_10px_rgba(0,245,255,0.2),0_0_10px_rgba(0,245,255,0.2)]",
          
          // Ghost
          variant === "ghost" && "bg-transparent text-text-secondary hover:text-white hover:bg-white/5",
          
          className
        )}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
        
        {/* Shimmer effect on primary buttons */}
        {variant === "primary" && (
          <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
        )}
      </motion.button>
    );
  }
);

NeonButton.displayName = "NeonButton";
