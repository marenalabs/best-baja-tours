"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const EASE = [0.23, 1, 0.32, 1] as const;

/**
 * Aparición al hacer scroll: solo opacity + translateY. Con reduced-motion, solo opacity.
 * El HTML del servidor sale visible: solo se oculta lo que está por debajo de la pantalla
 * una vez que el navegador ejecuta JavaScript. Sin JS, todo se lee.
 */
export function Reveal({ children, delay = 0, className, as = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" | "section" }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (el && el.getBoundingClientRect().top > window.innerHeight * 0.9) setArmed(true);
  }, []);
  const M = motion[as] as typeof motion.div;
  const off = { opacity: 0, y: reduce ? 0 : 18 };
  const on = { opacity: 1, y: 0 };
  return (
    <M
      ref={ref as React.Ref<HTMLDivElement>}
      className={className}
      initial={false}
      animate={armed ? off : on}
      whileInView={armed ? on : undefined}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: reduce ? 0.3 : 0.7, delay, ease: EASE }}
    >
      {children}
    </M>
  );
}

/** El sol sale una vez, al cargar. */
export function SunRise({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0.3 : 0.8, ease: EASE, delay: 0.15 }}
    />
  );
}
