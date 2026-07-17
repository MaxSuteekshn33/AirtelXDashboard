import { Check, X, Minus } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { COMPARISON_ROWS, COMPARISON_COLUMNS, type ComparisonValue } from "@/data/mock";

function ValueIcon({ value }: { value: ComparisonValue }) {
  if (value === true) return <Check className="h-4 w-4 text-primary mx-auto" aria-label="Yes" />;
  if (value === false) return <X className="h-4 w-4 text-white/25 mx-auto" aria-label="No" />;
  return <Minus className="h-4 w-4 text-text-secondary mx-auto" aria-label="Partial" />;
}

export function Comparison() {
  return (
    <section id="compare" className="py-20 sm:py-28 border-t border-white/[0.06] bg-background">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal className="text-center mb-12">
          <p className="text-sm font-medium text-primary tracking-wide mb-3">WHY AIRTEL WINS</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
            One box does what four boxes can&apos;t.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-x-auto rounded-2xl border border-white/[0.1]">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/[0.08] bg-surface-2">
                  <th className="p-4 text-left font-display font-medium text-text-secondary">Feature</th>
                  {COMPARISON_COLUMNS.map((col) => (
                    <th
                      key={col.key}
                      className={`p-4 text-center font-display font-medium ${
                        col.key === "xstreamOne" ? "text-primary" : "text-text-secondary"
                      }`}
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={i % 2 === 0 ? "bg-transparent" : "bg-white/[0.02]"}
                  >
                    <td className="p-4 text-foreground">{row.feature}</td>
                    {COMPARISON_COLUMNS.map((col) => (
                      <td key={col.key} className="p-4 text-center">
                        <ValueIcon value={row[col.key]} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
