"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setHidden(true), 2500);
    return () => window.clearTimeout(timer);
  }, []);

  if (hidden) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] grid place-items-center overflow-hidden bg-obsidian"
    >
      <div className="absolute inset-0 bg-vignette" />
      <div className="absolute left-1/2 top-1/2 h-px w-[42vw] -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-white/10">
        <motion.div
          className="h-full w-1/2 bg-resonance shadow-gold"
          initial={{ x: "-120%" }}
          animate={{ x: "240%" }}
          transition={{ duration: 1.65, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <motion.p
        initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ delay: 0.35, duration: 1.1 }}
        className="relative mt-28 text-center text-xs uppercase tracking-[0.5em] text-white/70"
      >
        There&apos;s always a voice.
      </motion.p>
      {Array.from({ length: 28 }).map((_, index) => (
        <motion.span
          key={index}
          className="absolute size-1 rounded-full bg-resonance/70"
          style={{ left: `${12 + ((index * 31) % 76)}%`, top: `${18 + ((index * 17) % 62)}%` }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 0.9, 0], scale: [0, 1, 0.4], y: [-8, -40] }}
          transition={{ duration: 2.2, delay: index * 0.045, repeat: Infinity, repeatDelay: 1.3 }}
        />
      ))}
    </motion.div>
  );
}
