"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** Retraso en segundos, para escalonar elementos. */
  delay?: number;
  className?: string;
  /** Animar al montar (portada) en lugar de al entrar en pantalla. */
  onMount?: boolean;
}

/** Aparición suave (opacidad + desplazamiento corto). Desactivada con prefers-reduced-motion. */
export function Reveal({ children, delay = 0, className, onMount = false }: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) return <div className={className}>{children}</div>;

  const visible = { opacity: 1, y: 0 };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      {...(onMount
        ? { animate: visible }
        : { whileInView: visible, viewport: { once: true, margin: "-10% 0px" } })}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
