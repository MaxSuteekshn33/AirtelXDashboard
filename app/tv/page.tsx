"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TV_NAV_ITEMS, TV_RAILS, PLATFORM_META, CONTENT_LIBRARY } from "@/data/mock";

type FocusZone = "nav" | "rail";

interface FocusState {
  zone: FocusZone;
  navIndex: number;
  railIndex: number;
  itemIndex: number;
}

const heroItem = CONTENT_LIBRARY[0];

export default function TVPage() {
  const [focus, setFocus] = useState<FocusState>({
    zone: "nav",
    navIndex: 0,
    railIndex: 0,
    itemIndex: 0,
  });

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      setFocus((prev) => {
        const rail = TV_RAILS[prev.railIndex];

        if (prev.zone === "nav") {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            return { ...prev, navIndex: Math.max(0, prev.navIndex - 1) };
          }
          if (e.key === "ArrowRight") {
            e.preventDefault();
            return { ...prev, navIndex: Math.min(TV_NAV_ITEMS.length - 1, prev.navIndex + 1) };
          }
          if (e.key === "ArrowDown") {
            e.preventDefault();
            return { zone: "rail", navIndex: prev.navIndex, railIndex: 0, itemIndex: 0 };
          }
          return prev;
        }

        // zone === 'rail'
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          return { ...prev, itemIndex: Math.max(0, prev.itemIndex - 1) };
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          return {
            ...prev,
            itemIndex: Math.min(rail.items.length - 1, prev.itemIndex + 1),
          };
        }
        if (e.key === "ArrowUp") {
          e.preventDefault();
          if (prev.railIndex === 0) {
            return { ...prev, zone: "nav" };
          }
          const nextRailIndex = prev.railIndex - 1;
          return {
            ...prev,
            railIndex: nextRailIndex,
            itemIndex: Math.min(prev.itemIndex, TV_RAILS[nextRailIndex].items.length - 1),
          };
        }
        if (e.key === "ArrowDown") {
          e.preventDefault();
          const nextRailIndex = Math.min(TV_RAILS.length - 1, prev.railIndex + 1);
          return {
            ...prev,
            railIndex: nextRailIndex,
            itemIndex: Math.min(prev.itemIndex, TV_RAILS[nextRailIndex].items.length - 1),
          };
        }
        return prev;
      });
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const heroPlatform = PLATFORM_META[heroItem.platform];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <Link
        href="/"
        className="fixed top-4 left-4 z-50 inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-background/70 backdrop-blur px-3 py-1.5 text-xs text-text-secondary hover:text-foreground hover:border-white/25"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Exit demo
      </Link>

      {/* Top nav */}
      <nav className="flex items-center justify-center gap-2 pt-6 pb-4">
        {TV_NAV_ITEMS.map((item, i) => {
          const focused = focus.zone === "nav" && focus.navIndex === i;
          return (
            <div
              key={item}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                focused
                  ? "bg-primary text-white scale-110 glow-red-sm"
                  : i === focus.navIndex
                  ? "bg-white/[0.1] text-foreground"
                  : "text-text-secondary"
              }`}
            >
              {item}
            </div>
          );
        })}
      </nav>
      <p className="text-center text-[11px] text-text-secondary/60 mb-6">
        Use arrow keys to navigate. ↓ from nav into rails, ↑ back to nav.
      </p>

      {/* Hero banner */}
      <div
        className="relative mx-6 sm:mx-10 h-[280px] sm:h-[360px] rounded-2xl overflow-hidden border border-white/[0.08] mb-10"
        style={{ background: `linear-gradient(135deg, ${heroItem.gradient[0]}, ${heroItem.gradient[1]})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        <div className="absolute bottom-6 left-6 sm:left-10 max-w-md">
          <span
            className="inline-block rounded px-2 py-0.5 text-[10px] font-bold tracking-wide mb-3"
            style={{ backgroundColor: heroPlatform.color, color: heroPlatform.textColor }}
          >
            {heroPlatform.label}
          </span>
          <h1 className="font-display font-bold text-2xl sm:text-4xl text-white leading-tight">
            {heroItem.title}
          </h1>
          <p className="text-sm text-white/60 mt-2">{heroItem.meta}</p>
        </div>
      </div>

      {/* Rails */}
      <div className="space-y-8 px-6 sm:px-10 pb-16">
        {TV_RAILS.map((rail, railIdx) => (
          <div key={rail.id}>
            <p className="text-sm font-medium text-text-secondary mb-3">{rail.title}</p>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {rail.items.map((item, itemIdx) => {
                const platform = PLATFORM_META[item.platform];
                const focused =
                  focus.zone === "rail" && focus.railIndex === railIdx && focus.itemIndex === itemIdx;
                return (
                  <div
                    key={item.id}
                    className={`shrink-0 w-44 sm:w-52 rounded-xl border overflow-hidden transition-all duration-150 ${
                      focused
                        ? "border-primary scale-110 z-10 shadow-[0_0_30px_rgba(228,0,0,0.4)]"
                        : "border-white/[0.08] scale-100"
                    }`}
                    style={{ background: `linear-gradient(160deg, ${item.gradient[0]}, ${item.gradient[1]})` }}
                  >
                    <div className="h-28 sm:h-32 flex flex-col justify-between p-3">
                      <span
                        className="self-start rounded px-1.5 py-0.5 text-[9px] font-bold tracking-wide"
                        style={{ backgroundColor: platform.color, color: platform.textColor }}
                      >
                        {platform.label}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white leading-tight line-clamp-2">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-white/50 mt-1">{item.meta}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
