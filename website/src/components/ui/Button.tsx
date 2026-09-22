import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", href, children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-[4px] uppercase tracking-wider font-mono font-semibold transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-[#9ec644] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer";
    
    const variants = {
      primary: "bg-[#ffffff] text-[#0c0f0a] hover:bg-[#f0f4ea] hover:shadow-[0_0_16px_rgba(255,255,255,0.4)] active:bg-[#dbe4d0] border border-white/30 shadow-[0_1px_3px_rgba(0,0,0,0.5)]",
      secondary: "bg-transparent border border-[#283424] text-[#ffffff] hover:border-[#9ec644] hover:text-[#9ec644] hover:bg-[#9ec644]/10",
      ghost: "bg-transparent text-[#c5d0bf] hover:bg-[#182015] hover:text-[#ffffff] border border-transparent",
    };

    const sizes = {
      sm: "h-8 px-3 text-xs",
      md: "h-10 px-5 text-xs",
      lg: "h-12 px-7 text-sm",
    };

    const classes = cn(baseStyles, variants[variant], sizes[size], className);

    if (href) {
      return (
        <Link href={href} className={classes} ref={ref as React.ForwardedRef<HTMLAnchorElement>}>
          {children}
        </Link>
      );
    }

    return (
      <button className={classes} ref={ref as React.ForwardedRef<HTMLButtonElement>} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
