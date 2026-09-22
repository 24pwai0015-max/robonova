import React from "react";
import { cn } from "@/lib/utils";

interface GridBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  fadeEdges?: boolean;
}

export function GridBackground({ fadeEdges = true, className, ...props }: GridBackgroundProps) {
  return (
    <div
      className={cn("absolute inset-0 pointer-events-none -z-10", className)}
      {...props}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "linear-gradient(to right, #1e1e2e 1px, transparent 1px), linear-gradient(to bottom, #1e1e2e 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          opacity: 0.3,
        }}
      />
      {fadeEdges && (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#0a0a0f_70%)]" />
      )}
    </div>
  );
}
