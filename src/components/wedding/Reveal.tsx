import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

// Shared scroll-reveal wrapper. One motion profile keeps every section's
// entrance consistent; reduced-motion users get content with no transform.
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string | undefined;
}) {
  const reduceMotion = useReducedMotion();

  const entrance = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
      };

  return (
    <motion.div
      className={className}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 0.61, 0.36, 1] }}
      {...entrance}
    >
      {children}
    </motion.div>
  );
}
