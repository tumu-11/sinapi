import { motion, useMotionValue, useReducedMotion, useSpring, type MotionStyle } from "motion/react";
import type { CSSProperties, PointerEvent, ReactNode } from "react";

/** A card that leans towards a fine pointer and lifts; touch and reduced-motion users get a still card. */
export function Tilt({ children, className, style, max = 8 }: { children: ReactNode; className?: string; style?: CSSProperties; max?: number }) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 18 });
  const sry = useSpring(ry, { stiffness: 220, damping: 18 });

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 2 * max);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 2 * max);
  }
  function reset() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      className={className}
      style={{ ...(style as MotionStyle), rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      whileHover={reduce ? {} : { y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  );
}
