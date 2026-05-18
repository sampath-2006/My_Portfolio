import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
}

export function SectionHeading({
  title,
  subtitle,
  align = "center",
  className,
  ...props
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center",
        align === "right" && "text-right",
        className
      )}
    >
      <h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 relative inline-block"
        {...props}
      >
        <span className="gradient-text">{title}</span>
        {/* Glow underline */}
        <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-neon-cyan rounded-full shadow-[0_0_10px_#00f5ff]" />
        <span className="absolute -bottom-2 left-1/3 w-1/4 h-1 bg-neon-purple rounded-full shadow-[0_0_10px_#8b5cf6] translate-x-2" />
      </h2>
      {subtitle && (
        <p className="text-text-secondary text-lg max-w-2xl mt-4 mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
