import React from "react";
import { cn } from "@/lib/utils";

interface StatusIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  status: "completed" | "current" | "upcoming";
  label?: string;
}

export function StatusIndicator({ status, label, className, ...props }: StatusIndicatorProps) {
  return (
    <div className={cn("flex items-center space-x-2", className)} {...props}>
      <div className="relative flex items-center justify-center w-3 h-3">
        {status === "completed" && <div className="w-2.5 h-2.5 rounded-full bg-[#9ec644] shadow-[0_0_8px_rgba(158,198,68,0.8)]" />}
        {status === "current" && (
          <>
            <div className="absolute w-full h-full rounded-full bg-[#ffffff] opacity-40 animate-ping" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffffff] shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
          </>
        )}
        {status === "upcoming" && (
          <div className="w-2.5 h-2.5 rounded-full border-2 border-[#43513e]" />
        )}
      </div>
      {label && (
        <span
          className={cn(
            "text-sm font-medium",
            status === "completed" && "text-[#f2f5ef]",
            status === "current" && "text-[#ffffff] font-semibold",
            status === "upcoming" && "text-[#8f9e87]"
          )}
        >
          {label}
        </span>
      )}
    </div>
  );
}
