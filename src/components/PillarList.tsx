"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

type Pillar = { title: string; desc: string };

function Item({ pillar }: { pillar: Pillar }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "start 45%"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [24, 0]);

  return (
    <motion.div ref={ref} style={reduce ? undefined : { opacity, x }} className="py-12">
      <h4 className="mb-4 font-serif text-2xl text-ink md:text-4xl">{pillar.title}</h4>
      <p className="max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">{pillar.desc}</p>
    </motion.div>
  );
}

// Liste dont le fil doré se remplit au fil du scroll, chaque domaine s'allumant à son tour
export default function PillarList({ pillars }: { pillars: Pillar[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div ref={ref} className="relative pl-8 md:pl-12">
      <div className="absolute left-0 top-0 h-full w-px bg-line" />
      <motion.div style={{ scaleY }} className="absolute left-0 top-0 h-full w-px origin-top bg-gold" />
      {pillars.map((p) => (
        <Item key={p.title} pillar={p} />
      ))}
    </div>
  );
}
