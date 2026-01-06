import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

interface SavageButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'outline';
}

export function SavageButton({ 
  children, 
  className = "", 
  variant = 'primary',
  ...props 
}: SavageButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative px-8 py-4 font-display font-bold text-lg uppercase tracking-wider transition-all duration-300",
        variant === 'primary' 
          ? "bg-white text-black hover:bg-zinc-200" 
          : "bg-transparent text-white border border-white/20 hover:border-white hover:bg-white/5",
        className
      )}
      {...props}
    >
      {children}
      {variant === 'primary' && (
        <div className="absolute inset-0 -z-10 bg-white/20 blur-lg opacity-0 transition-opacity duration-300 hover:opacity-100" />
      )}
    </motion.button>
  );
}
