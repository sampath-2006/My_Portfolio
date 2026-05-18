import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  glowColor?: "cyan" | "purple" | "magenta" | "blue";
  borderGlow?: boolean;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  (
    {
      children,
      className,
      hoverEffect = true,
      glowColor,
      borderGlow = false,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "glass-card p-6 md:p-8 relative overflow-hidden group",
          hoverEffect && "hover:-translate-y-1 transition-all duration-300",
          glowColor === "cyan" && "hover:border-neon-cyan/50 hover:shadow-[0_0_30px_rgba(0,245,255,0.1)]",
          glowColor === "purple" && "hover:border-neon-purple/50 hover:shadow-[0_0_30px_rgba(139,92,246,0.1)]",
          glowColor === "magenta" && "hover:border-neon-magenta/50 hover:shadow-[0_0_30px_rgba(255,0,255,0.1)]",
          glowColor === "blue" && "hover:border-neon-blue/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)]",
          className
        )}
        {...props}
      >
        {borderGlow && (
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-white/20 to-transparent" />
            <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          </div>
        )}
        <div className="relative z-10">{children}</div>
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";
