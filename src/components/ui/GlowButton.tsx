import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "../../lib/cn";

interface GlowButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "ghost";
}

export const GlowButton = ({
  children,
  className,
  variant = "primary",
  ...props
}: GlowButtonProps) => (
  <motion.button
    whileHover={{ scale: 1.02, y: -2 }}
    whileTap={{ scale: 0.98 }}
    className={cn(
      "inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition-all",
      variant === "primary" &&
        "bg-gradient-to-r from-electric via-blush to-neon text-slate-950 shadow-glow",
      variant === "secondary" && "border border-white/15 bg-white/10 text-white backdrop-blur-xl",
      variant === "ghost" && "text-white/75 hover:text-white",
      "disabled:cursor-not-allowed disabled:opacity-60",
      className
    )}
    {...props}
  >
    {children}
  </motion.button>
);
