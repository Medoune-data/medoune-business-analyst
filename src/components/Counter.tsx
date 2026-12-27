"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

// Compteur qui monte de 0 à la valeur quand il devient visible
export default function Counter({
  value,
  suffix = "",
  pad = 0,
}: {
  value: number;
  suffix?: string;
  pad?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  const shown = reduce ? value : n;
  return (
    <span ref={ref}>
      {String(shown).padStart(pad, "0")}
      {suffix}
    </span>
  );
}
