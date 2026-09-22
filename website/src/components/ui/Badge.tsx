import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "completed" | "current" | "upcoming";
}

export function Badge({ className, variant = "completed", children, ...props }: BadgeProps) {
  const variants = {
    completed: "bg-[#9ec644]/15 text-[#9ec644] border-[#9ec644]/35 shadow-[0_0_8px_rgba(158,198,68,0.15)]",
    current: "bg-white/15 text-[#ffffff] border-white/40 shadow-[0_0_8px_rgba(255,255,255,0.2)]",
    upcoming: "bg-[#182015] text-[#8f9e87] border-[#283424]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-[4px] text-xs font-mono border uppercase tracking-wider",
        variants[variant],
        className
      )}
      {...props}
    >
      {variant === "current" && (
        <span className="w-1.5 h-1.5 rounded-[2px] bg-[#ffffff] mr-1.5 animate-pulse shadow-[0_0_4px_#ffffff]" />
      )}
      {children}
    </span>
  );
}
