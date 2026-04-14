"use client";

import { cn } from "@/lib/utils";
import React from "react";

interface AizenGlassProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glow?: boolean;
}

export function AizenGlass({ children, className, glow = false, ...props }: AizenGlassProps) {
  return (
    <div
      className={cn(
        "relative rounded-3xl border border-white/10 bg-background/40 backdrop-blur-xl transition-all duration-500 overflow-hidden",
        glow && "shadow-[0_0_50px_-12px_rgba(var(--primary-rgb),0.3)] hover:shadow-[0_0_70px_-10px_rgba(var(--primary-rgb),0.5)]",
        className
      )}
      {...props}
    >
      {/* Subtle inner light effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      
      {/* Border highlight */}
      <div className="absolute inset-[1px] rounded-[calc(1.5rem-1px)] border border-white/5 pointer-events-none" />

      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
