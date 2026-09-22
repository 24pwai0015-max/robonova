"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  progress: number; // 0 to 100
  showLabel?: boolean;
}

export function ProgressBar({ progress, showLabel = false, className, ...props }: ProgressBarProps) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    // Animate on mount
    const timer = setTimeout(() => {
      setWidth(Math.min(Math.max(progress, 0), 100));
    }, 100);
    return () => clearTimeout(timer);
  }, [progress]);

  return (
    <div className={cn("w-full", className)} {...props}>
      {showLabel && (
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs font-mono text-[#8f9e87]">Progress</span>
          <span className="text-xs font-mono text-[#9ec644] font-semibold">{width}%</span>
        </div>
      )}
      <div className="h-1.5 w-full bg-[#182015] rounded-full overflow-hidden border border-[#283424]/40">
        <div
          className="h-full bg-gradient-to-r from-[#84a93b] to-[#9ec644] transition-all duration-1000 ease-out rounded-full shadow-[0_0_8px_rgba(158,198,68,0.5)]"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}
