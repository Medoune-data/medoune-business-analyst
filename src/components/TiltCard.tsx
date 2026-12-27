"use client";
import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

// Carte qui s'incline en 3D vers la souris, avec un reflet lumineux.
// Avec `href` : lien externe. Sans `href` : simple bloc (le contenu peut porter ses propres liens).
export default function TiltCard({
  href,
  children,
  className,
  tone = "dark",
}: {
  href?: string;
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 200, damping: 20 });
  const sy = useSpring(py, { stiffness: 200, damping: 20 });
  const rotateY = useTransform(sx, [0, 1], [-9, 9]);
  const rotateX = useTransform(sy, [0, 1], [9, -9]);
  const gx = useTransform(sx, (v) => `${v * 100}%`);
  const gy = useTransform(sy, (v) => `${v * 100}%`);
  const color = tone === "dark" ? "rgba(242,140,40,0.22)" : "rgba(180,128,44,0.12)";
  const glow = useMotionTemplate`radial-gradient(380px circle at ${gx} ${gy}, ${color}, transparent 60%)`;

  const common = {
    onPointerMove: reduce
      ? undefined
      : (e: PointerEvent<HTMLElement>) => {
          const r = e.currentTarget.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width);
          py.set((e.clientY - r.top) / r.height);
        },
    onPointerLeave: reduce
      ? undefined
      : () => {
          px.set(0.5);
          py.set(0.5);
        },
    style: reduce
      ? undefined
      : { rotateX, rotateY, transformPerspective: 900, transformStyle: "preserve-3d" as const },
    className: `group relative block ${className ?? ""}`,
  };

  const inner = (
    <>
      <motion.div
        aria-hidden
        style={{ background: glow }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div style={reduce ? undefined : { transform: "translateZ(40px)" }} className="relative flex h-full flex-col justify-between">
        {children}
      </div>
    </>
  );

  return href ? (
    <motion.a href={href} target="_blank" rel="noopener noreferrer" {...common}>
      {inner}
    </motion.a>
  ) : (
    <motion.div {...common}>{inner}</motion.div>
  );
}
