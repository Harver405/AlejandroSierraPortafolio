"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** Retraso en segundos, para escalonar elementos. */
  delay?: number;
  className?: string;
  /** Animar al montar (portada) en lugar de al entrar en pantalla. */
  onMount?: boolean;
}

/**
 * Aparición suave (opacidad + desplazamiento corto).
 * Con prefers-reduced-motion el CSS global ([data-reveal]) lo deja visible y quieto. Se resuelve
 * en CSS y no con useReducedMotion para que el HTML del servidor y el del cliente coincidan.
 */
export function Reveal({ children, delay = 0, className, onMount = false }: RevealProps) {
  const visible = { opacity: 1, y: 0 };
  return (
    <motion.div
      data-reveal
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
