"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

// Portrait avec léger effet de profondeur au scroll
export default function HeroPhoto() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div ref={ref} className="relative aspect-[4/5] w-full overflow-hidden border border-line bg-paper-deep">
      <motion.div style={reduce ? undefined : { y }} className="absolute inset-[-10%]">
        <Image
          src="/medoune.jpg"
          alt="Medoune Camara"
          fill
          priority
          sizes="(min-width: 1024px) 28rem, 90vw"
          className="object-cover contrast-[1.05]"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
      <span className="absolute bottom-5 left-5 bg-paper/85 px-3 py-1 text-sm text-ink backdrop-blur-sm">
        Yamoussoukro, Côte d'Ivoire
      </span>
    </div>
  );
}
