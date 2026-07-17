import { Reveal } from "@/components/reveal";
import { EPG_CHANNELS } from "@/data/mock";

export function EPGStrip() {
  return (
    <section id="epg" className="py-20 sm:py-24 border-t border-white/[0.06] bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mb-10">
          <p className="text-sm font-medium text-primary tracking-wide mb-3">LIVE TV GUIDE</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
            350+ channels. One guide.
          </h2>
        </Reveal>

        <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 snap-x">
          {EPG_CHANNELS.map((ch) => (
            <div
              key={ch.id}
              className="snap-start shrink-0 w-64 rounded-xl border border-white/[0.08] bg-surface-2 p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="rounded bg-white/[0.08] px-2 py-1 text-xs font-bold tracking-wide text-foreground">
                  {ch.name}
                </span>
                <span className="text-[10px] text-text-secondary uppercase">{ch.genre}</span>
              </div>
              <p className="text-sm font-medium text-foreground line-clamp-1">{ch.nowPlaying}</p>
              <div className="mt-2 h-1 w-full rounded-full bg-white/10 overflow-hidden">
                <div className="h-full bg-primary" style={{ width: `${ch.progress}%` }} />
              </div>
              <p className="mt-2 text-[11px] text-text-secondary">Next: {ch.next}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
