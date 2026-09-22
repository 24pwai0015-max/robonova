import React from "react";
import { cn } from "@/lib/utils";

interface TechTagProps extends React.HTMLAttributes<HTMLSpanElement> {
  label: string;
}

export function TechTag({ label, className, ...props }: TechTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-[4px] text-xs font-mono border border-[#283424] bg-[#141812]/90 text-[#c5d0bf] hover:border-[#9ec644]/50 hover:text-[#ffffff] transition-colors",
        className
      )}
      {...props}
    >
      {label}
    </span>
  );
}
