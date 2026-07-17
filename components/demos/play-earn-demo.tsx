"use client";

import { useEffect, useRef, useState } from "react";
import { Coins, Flame, Trophy } from "lucide-react";
import { COINS_BALANCE, WEEKLY_STREAK, LIVE_QUIZ, LEADERBOARD } from "@/data/mock";

function easeOutQuad(t: number) {
  return 1 - (1 - t) * (1 - t);
}

function AnimatedCoins({ target }: { target: number }) {
  const [value, setValue] = useState(0);
  const fromRef = useRef(0);

  useEffect(() => {
    const from = fromRef.current;
    const start = performance.now();
    const duration = 1000;
    let rafId: number;

    function tick(now: number) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = easeOutQuad(progress);
      const current = Math.round(from + (target - from) * eased);
      setValue(current);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        fromRef.current = target;
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target]);

  return (
    <span className="font-display font-bold text-3xl tabular-nums">
      {value.toLocaleString("en-IN")}
    </span>
  );
}

export function PlayEarnDemo() {
  const [coins, setCoins] = useState(COINS_BALANCE);
  const [answered, setAnswered] = useState(false);
  const [leaderboard, setLeaderboard] = useState(LEADERBOARD);

  function answerQuiz() {
    if (answered) return;
    setAnswered(true);
    const newCoins = coins + LIVE_QUIZ.reward;
    setCoins(newCoins);
    setLeaderboard((prev) =>
      prev
        .map((entry) => (entry.isYou ? { ...entry, coins: newCoins } : entry))
        .sort((a, b) => b.coins - a.coins)
        .map((entry, i) => ({ ...entry, rank: i + 1 }))
    );
  }

  return (
    <div className="rounded-2xl border border-white/[0.1] bg-surface-2 p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15">
            <Coins className="h-6 w-6 text-primary" />
          </div>
          <div>
            <AnimatedCoins target={coins} />
            <p className="text-xs text-text-secondary">Xstream Coins</p>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5">
          {WEEKLY_STREAK.map((d) => (
            <div key={d.day} className="flex flex-col items-center gap-1">
              <div
                className={`flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full text-[10px] font-medium ${
                  d.done ? "bg-primary text-white" : "bg-white/[0.06] text-text-secondary"
                }`}
              >
                {d.done ? <Flame className="h-3.5 w-3.5" /> : d.day.charAt(0)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-white/[0.1] bg-background/60 p-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-foreground">{LIVE_QUIZ.question}</p>
          <p className="text-xs text-text-secondary mt-0.5">{LIVE_QUIZ.subtext}</p>
        </div>
        <button
          onClick={answerQuiz}
          disabled={answered}
          className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-white hover:bg-primary/90 disabled:opacity-60 disabled:cursor-default transition-colors"
        >
          {answered ? `+${LIVE_QUIZ.reward} earned` : `Predict · +${LIVE_QUIZ.reward}`}
        </button>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-3 text-xs font-medium text-text-secondary">
          <Trophy className="h-3.5 w-3.5" /> Leaderboard
        </div>
        <ul className="space-y-1.5">
          {leaderboard.map((entry) => (
            <li
              key={entry.name}
              className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm ${
                entry.isYou ? "bg-primary/10 border border-primary/30" : "bg-background/40"
              }`}
            >
              <span className="flex items-center gap-3">
                <span className="w-4 text-text-secondary text-xs">{entry.rank}</span>
                <span className={entry.isYou ? "font-semibold text-foreground" : "text-foreground"}>
                  {entry.name}
                </span>
              </span>
              <span className="tabular-nums text-text-secondary">{entry.coins.toLocaleString("en-IN")}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
