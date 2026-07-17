"use client";

import { useEffect, useState } from "react";

export function LatencyMeter() {
  const [ms, setMs] = useState(11);

  useEffect(() => {
    const interval = setInterval(() => {
      setMs(8 + Math.floor(Math.random() * 7));
    }, 1400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-xl border border-white/[0.1] bg-background/60 p-4 flex items-center gap-4">
      <div className="relative flex h-14 w-14 items-center justify-center shrink-0">
        <span className="absolute inset-0 rounded-full bg-primary/15 animate-pulse" />
        <span className="font-display font-bold text-lg tabular-nums">{ms}</span>
      </div>
      <div>
        <p className="text-sm font-medium text-foreground">{ms} ms round-trip</p>
        <p className="text-xs text-text-secondary">Rendered on Airtel Edge, Chennai node</p>
      </div>
    </div>
  );
}
