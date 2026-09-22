import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  withDecoration?: boolean;
}

export function SectionHeader({
  className,
  eyebrow,
  title,
  description,
  align = "left",
  withDecoration = true,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col space-y-2",
        align === "center" ? "text-center items-center" : "text-left items-start",
        className
      )}
      {...props}
    >
      {eyebrow && (
        <span className="text-[#9ec644] font-mono text-xs uppercase tracking-[0.15em] font-semibold flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#9ec644] rounded-[1px] inline-block shadow-[0_0_6px_rgba(158,198,68,0.8)]"></span>
          {eyebrow}
        </span>
      )}
      <h2 className="font-headline text-3xl md:text-4xl lg:text-5xl font-bold text-[#ffffff] tracking-tight">
        {title}
      </h2>
      {withDecoration && (
        <div
          className={cn(
            "h-[1px] bg-gradient-to-r from-[#9ec644] to-transparent mt-2",
            align === "center" ? "w-24 bg-gradient-to-r from-transparent via-[#9ec644] to-transparent" : "w-16"
          )}
        />
      )}
      {description && (
        <p className="text-[#c5d0bf] max-w-2xl text-base md:text-lg mt-3 leading-relaxed font-sans">
          {description}
        </p>
      )}
    </div>
  );
}
