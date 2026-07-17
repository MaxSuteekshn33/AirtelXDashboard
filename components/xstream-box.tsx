"use client";

import { motion } from "framer-motion";

export function XstreamBox() {
  return (
    <div className="relative flex items-center justify-center h-[320px] w-[320px] sm:h-[400px] sm:w-[400px]">
      {/* Rotating glow ring */}
      <motion.div
        className="absolute h-[280px] w-[280px] sm:h-[340px] sm:w-[340px] rounded-full"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0%, rgba(228,0,0,0.9) 15%, transparent 35%, transparent 65%, rgba(228,0,0,0.5) 85%, transparent 100%)",
          filter: "blur(6px)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        aria-hidden
      />
      <div
        className="absolute h-[240px] w-[240px] sm:h-[300px] sm:w-[300px] rounded-full bg-primary/10 blur-2xl"
        aria-hidden
      />

      {/* Floating box */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
        style={{ perspective: "800px" }}
      >
        <div
          className="relative h-[120px] w-[220px] sm:h-[140px] sm:w-[260px] rounded-2xl border border-white/[0.12]"
          style={{
            background: "linear-gradient(155deg, #1c1c20 0%, #101012 55%, #0b0b0d 100%)",
            boxShadow:
              "0 30px 60px -20px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)",
            transform: "rotateX(8deg) rotateY(-10deg)",
          }}
        >
          <div className="absolute top-4 left-5 h-1.5 w-10 rounded-full bg-white/10" />
          <div className="absolute bottom-5 right-6 h-2.5 w-2.5 rounded-full bg-primary glow-red-sm" />
          <div className="absolute inset-x-5 bottom-9 h-px bg-white/[0.06]" />
          <span className="absolute bottom-2 right-6 text-[9px] tracking-[0.2em] text-white/25 font-display">
            XSTREAM ONE
          </span>
        </div>
      </motion.div>
    </div>
  );
}
