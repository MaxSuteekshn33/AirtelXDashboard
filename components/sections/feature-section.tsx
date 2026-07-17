import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

export function FeatureSection({
  id,
  eyebrow,
  title,
  description,
  outcome,
  reversed = false,
  demo,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  outcome: string;
  reversed?: boolean;
  demo: ReactNode;
}) {
  return (
    <section id={id} className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <Reveal className={reversed ? "lg:order-2" : ""}>
            <p className="text-sm font-medium text-primary tracking-wide mb-4">{eyebrow}</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-balance">
              {title}
            </h2>
            <p className="mt-5 text-lg text-text-secondary max-w-lg">{description}</p>
            <p className="mt-4 font-display font-semibold text-foreground">{outcome}</p>
          </Reveal>
          <Reveal delay={0.1} className={reversed ? "lg:order-1" : ""}>
            {demo}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
