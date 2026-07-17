"use client";

import { motion } from "framer-motion";
import { ParticleMesh } from "@/components/particle-mesh";
import { XstreamBox } from "@/components/xstream-box";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-background">
      <ParticleMesh className="absolute inset-0" />
      <div className="grain-overlay" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(228,0,0,0.14), transparent 60%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl w-full px-6 pt-24 pb-16 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] px-3 py-1 text-xs text-text-secondary mb-6"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Concept prototype from Airtel&apos;s innovation lab
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-5xl sm:text-6xl lg:text-[4.2rem] leading-[1.02] tracking-tight text-balance"
          >
            One Box.
            <br />
            Every Screen.
            <br />
            <span className="text-gradient-red">Your Whole Home.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-lg text-text-secondary max-w-md"
          >
            Xstream Box entertainment, supercharged by Xtelify Cloud.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#features"
              className="group inline-flex items-center rounded-full bg-primary px-6 py-3.5 font-medium text-white transition-all hover:bg-primary/90 hover:shadow-[0_0_50px_rgba(228,0,0,0.5)]"
            >
              See it in action
            </a>
            <a
              href="#plans"
              className="inline-flex items-center rounded-full border border-white/[0.14] px-6 py-3.5 font-medium text-foreground transition-colors hover:border-white/30 hover:bg-white/[0.04]"
            >
              View plans
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center lg:justify-end"
        >
          <XstreamBox />
        </motion.div>
      </div>
    </section>
  );
}
