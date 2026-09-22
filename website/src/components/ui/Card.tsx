import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  hover?: boolean;
  accentTop?: boolean;
  accentBorder?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hoverEffect = false, hover = false, accentTop = false, accentBorder = false, padding = "md", children, ...props }, ref) => {
    const shouldHover = hoverEffect || hover;
    const shouldAccent = accentTop || accentBorder;

    const paddingStyles = {
      none: "",
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "bg-[#141812]/85 backdrop-blur-md border border-[#283424] rounded-[4px] transition-all duration-250",
          shouldHover && "hover:border-[#9ec644]/50 hover:shadow-[0_0_20px_rgba(158,198,68,0.12)]",
          shouldAccent && "border-t-2 border-t-[#9ec644]",
          paddingStyles[padding],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";
