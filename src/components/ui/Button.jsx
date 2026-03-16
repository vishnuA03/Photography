import React from 'react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Utility for merging tailwind classes safely
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const Button = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-inter tracking-widest uppercase transition-all duration-300 relative overflow-hidden group";
  
  const variants = {
    primary: "bg-premium-gold text-premium-black hover:bg-white",
    outline: "border border-premium-gold text-premium-gold hover:bg-premium-gold hover:text-premium-black",
    ghost: "text-premium-cream hover:text-premium-gold",
    glass: "glass-dark hover:bg-white/10 text-premium-cream"
  };
  
  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
};

export default Button;
