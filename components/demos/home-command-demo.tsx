"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, ShieldCheck, Lightbulb, Snowflake, Lock } from "lucide-react";
import { SMART_TOGGLES, SHIELD_STATUS } from "@/data/mock";
import { Switch } from "@/components/ui/switch";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  lights: Lightbulb,
  ac: Snowflake,
  lock: Lock,
};

export function HomeCommandDemo() {
  const [ringing, setRinging] = useState(false);
  const [status, setStatus] = useState<"idle" | "accepted" | "ignored">("idle");
  const [toggles, setToggles] = useState(
    Object.fromEntries(SMART_TOGGLES.map((t) => [t.id, t.defaultOn]))
  );

  function ringDoorbell() {
    setStatus("idle");
    setRinging(true);
  }

  return (
    <div className="rounded-2xl border border-white/[0.1] bg-surface-2 p-5 sm:p-6 space-y-5">
      <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#1a1030] via-[#0b0b0d] to-[#0a1a2a]">
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="font-display text-white/20 text-2xl sm:text-3xl font-bold tracking-tight">
            Now Playing
          </p>
        </div>
        <div className="absolute bottom-3 left-3 right-3 h-1 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full w-2/3 bg-primary" />
        </div>

        <AnimatePresence>
          {ringing && (
            <motion.div
              initial={{ x: 60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 60, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="absolute top-3 right-3 w-36 sm:w-44 rounded-lg border border-white/20 bg-black/80 backdrop-blur-sm overflow-hidden"
            >
              <div className="h-20 sm:h-24 bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                <span className="text-[10px] text-white/50">Front door camera</span>
              </div>
              {status === "idle" && (
                <div className="flex divide-x divide-white/10 border-t border-white/10">
                  <button
                    onClick={() => setStatus("accepted")}
                    className="flex-1 py-1.5 text-[11px] font-medium text-white hover:bg-white/10"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => setStatus("ignored")}
                    className="flex-1 py-1.5 text-[11px] font-medium text-white/60 hover:bg-white/10"
                  >
                    Ignore
                  </button>
                </div>
              )}
              {status !== "idle" && (
                <p className="py-1.5 text-center text-[11px] text-white/70 border-t border-white/10">
                  {status === "accepted" ? "Call accepted" : "Dismissed"}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        onClick={ringDoorbell}
        className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] px-4 py-2 text-sm text-foreground hover:border-primary/50 hover:bg-primary/10 transition-colors"
      >
        <Bell className="h-4 w-4" /> Ring doorbell
      </button>

      <div className="grid grid-cols-3 gap-3">
        {SMART_TOGGLES.map((toggle) => {
          const Icon = ICONS[toggle.id];
          return (
            <div
              key={toggle.id}
              className="flex flex-col items-center gap-2 rounded-xl border border-white/[0.08] bg-background/50 p-3"
            >
              <Icon className="h-4 w-4 text-text-secondary" />
              <span className="text-[11px] text-center text-text-secondary leading-tight">
                {toggle.label}
              </span>
              <Switch
                checked={toggles[toggle.id]}
                onCheckedChange={(checked: boolean) =>
                  setToggles((prev) => ({ ...prev, [toggle.id]: checked }))
                }
                aria-label={toggle.label}
              />
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-background/50 p-4">
        <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
        <p className="text-sm text-foreground">
          <span className="font-semibold">Shield:</span> {SHIELD_STATUS.threatsBlocked} threats blocked{" "}
          {SHIELD_STATUS.window}
        </p>
      </div>
    </div>
  );
}
