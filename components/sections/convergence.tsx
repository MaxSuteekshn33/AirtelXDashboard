"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/reveal";

const CONNECTORS = [
  {
    label: "Content",
    detail: "350+ live channels and 20+ OTT apps, unified.",
  },
  {
    label: "Compute",
    detail: "Cloud gaming and AR/VR rendered on Airtel edge servers.",
  },
  {
    label: "Intelligence",
    detail: "An AI concierge that knows your family's habits.",
  },
];

function NodeCard({
  title,
  subtitle,
  featured,
}: {
  title: string;
  subtitle: string;
  featured?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border px-6 py-5 text-center ${
        featured
          ? "border-primary/40 bg-primary/[0.08] glow-red"
          : "border-white/[0.1] bg-surface-2"
      }`}
    >
      <p className="font-display font-semibold text-lg">{title}</p>
      <p className="text-sm text-text-secondary mt-1">{subtitle}</p>
    </div>
  );
}

export function Convergence() {
  return (
    <section className="relative py-28 bg-background overflow-hidden">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
            The box was the screen.
            <br />
            <span className="text-gradient-red">Now it&apos;s the operating system of your home.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-6 sm:gap-16 mb-4">
          <Reveal>
            <NodeCard title="Xstream Box" subtitle="4K streaming hardware" />
          </Reveal>
          <Reveal delay={0.1}>
            <NodeCard title="Xtelify Cloud" subtitle="Sovereign cloud and AI" />
          </Reveal>
        </div>

        <div className="relative py-6 space-y-5">
          {CONNECTORS.map((c, i) => (
            <div key={c.label} className="relative flex items-center gap-4">
              <span className="h-2 w-2 rounded-full bg-white/30 shrink-0" />
              <div className="relative flex-1 h-px bg-white/[0.08] overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, delay: i * 0.25, ease: "easeInOut" }}
                  style={{ transformOrigin: "left" }}
                  className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary to-primary/80"
                />
              </div>
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.25 + 0.5 }}
                className="shrink-0 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-white"
                title={c.detail}
              >
                {c.label}
              </motion.span>
              <div className="relative flex-1 h-px bg-white/[0.08] overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, delay: i * 0.25, ease: "easeInOut" }}
                  style={{ transformOrigin: "right" }}
                  className="absolute inset-0 bg-gradient-to-l from-primary/80 via-primary to-primary/80"
                />
              </div>
              <span className="h-2 w-2 rounded-full bg-white/30 shrink-0" />
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-6">
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="w-full sm:w-auto sm:min-w-[280px]"
          >
            <NodeCard title="Xstream One" subtitle="The Digital Home OS" featured />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
