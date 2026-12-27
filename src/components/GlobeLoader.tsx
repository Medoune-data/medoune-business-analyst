"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Three.js n'est chargé que sur écran moyen/grand et si les animations ne sont pas réduites
const Globe = dynamic(() => import("./Globe"), { ssr: false });

export default function GlobeLoader() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const big = window.matchMedia("(min-width: 768px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(big && !reduce);
  }, []);
  return enabled ? <Globe /> : null;
}
