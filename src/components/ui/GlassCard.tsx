import { motion } from "framer-motion";
import { PropsWithChildren } from "react";
import { cn } from "../../lib/cn";

interface GlassCardProps extends PropsWithChildren {
  className?: string;
}

export const GlassCard = ({ children, className }: GlassCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.45, ease: "easeOut" }}
    className={cn(
      "rounded-[28px] border border-white/10 bg-white/8 p-6 shadow-float backdrop-blur-2xl",
      "before:pointer-events-none before:absolute before:inset-0 before:rounded-[28px] before:border before:border-white/10",
      "relative overflow-hidden",
      className
    )}
  >
    {children}
  </motion.div>
);

