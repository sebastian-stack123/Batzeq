import { motion } from "motion/react";
import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "../utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  href?: string;
  isExternal?: boolean;
}

export function Button({ 
  children, 
  variant = "primary", 
  size = "md", 
  className,
  href,
  isExternal,
  ...props 
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-wine-red focus:ring-offset-2 focus:ring-offset-cream-white rounded-md";
  
  const variants = {
    primary: "bg-wine-red text-white hover:bg-[#5a1824] shadow-md hover:shadow-lg",
    secondary: "bg-dark-orange text-white hover:bg-[#b0500e] shadow-md hover:shadow-lg",
    outline: "border border-wine-red text-wine-red hover:bg-wine-red hover:text-white"
  };
  
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const Component = motion.button;

  if (href) {
    return (
      <motion.a 
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <Component 
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </Component>
  );
}
