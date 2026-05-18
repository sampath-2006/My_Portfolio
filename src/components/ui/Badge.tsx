import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "glow";
  color?: "cyan" | "purple" | "magenta" | "blue" | "green";
}

export function Badge({
  children,
  className,
  variant = "default",
  color = "cyan",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors",
        
        // Default variant
        variant === "default" && "bg-white/10 text-white border border-white/5",
        variant === "default" && color === "cyan" && "hover:bg-neon-cyan/20 hover:text-neon-cyan hover:border-neon-cyan/30",
        
        // Outline variant
        variant === "outline" && "bg-transparent border border-white/20 text-text-secondary",
        
        // Glow variant
        variant === "glow" && color === "cyan" && "bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30 shadow-[0_0_10px_rgba(0,245,255,0.2)]",
        variant === "glow" && color === "purple" && "bg-neon-purple/10 text-neon-purple border border-neon-purple/30 shadow-[0_0_10px_rgba(139,92,246,0.2)]",
        variant === "glow" && color === "magenta" && "bg-neon-magenta/10 text-neon-magenta border border-neon-magenta/30 shadow-[0_0_10px_rgba(255,0,255,0.2)]",
        
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
