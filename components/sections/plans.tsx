"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { PLANS, ANNUAL_MONTHS_FREE } from "@/data/mock";

export function Plans() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="plans" className="py-20 sm:py-28 border-t border-white/[0.06] bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="text-center mb-10">
          <p className="text-sm font-medium text-primary tracking-wide mb-3">PLANS</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
            One plan. Everything included.
          </h2>
          <p className="mt-4 text-text-secondary">No separate console. No separate streaming sticks. No separate bills.</p>

          <div className="mt-8 inline-flex items-center rounded-full border border-white/[0.12] p-1">
            <button
              onClick={() => setAnnual(false)}
              className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                !annual ? "bg-primary text-white" : "text-text-secondary"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                annual ? "bg-primary text-white" : "text-text-secondary"
              }`}
            >
              Annual · {ANNUAL_MONTHS_FREE} months free
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {PLANS.map((plan, i) => {
            const annualMonthlyEquivalent = Math.round(
              (plan.monthlyPrice * (12 - ANNUAL_MONTHS_FREE)) / 12
            );
            const displayPrice = annual ? annualMonthlyEquivalent : plan.monthlyPrice;
            const yearlyTotal = plan.monthlyPrice * (12 - ANNUAL_MONTHS_FREE);

            return (
              <Reveal key={plan.id} delay={i * 0.1}>
                <div
                  className={`relative h-full rounded-2xl border p-6 flex flex-col ${
                    plan.popular
                      ? "border-primary/50 bg-primary/[0.06] glow-red"
                      : "border-white/[0.1] bg-surface-2"
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-medium text-white">
                      Most popular
                    </span>
                  )}
                  <p className="font-display font-semibold text-xl">{plan.name}</p>
                  <p className="text-sm text-text-secondary mt-1">{plan.tagline}</p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="font-display font-bold text-4xl tabular-nums">
                      ₹{displayPrice.toLocaleString("en-IN")}
                    </span>
                    <span className="text-text-secondary text-sm">/mo</span>
                  </div>
                  {annual && (
                    <p className="text-xs text-text-secondary mt-1">
                      Billed ₹{yearlyTotal.toLocaleString("en-IN")} / year
                    </p>
                  )}

                  <ul className="mt-6 space-y-3 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                        <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`mt-8 w-full rounded-full py-3 text-sm font-medium transition-colors ${
                      plan.popular
                        ? "bg-primary text-white hover:bg-primary/90"
                        : "border border-white/[0.14] text-foreground hover:border-white/30 hover:bg-white/[0.04]"
                    }`}
                  >
                    Choose {plan.name}
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
