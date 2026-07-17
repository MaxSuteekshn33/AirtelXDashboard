"use client";

import { useEffect, useState } from "react";
import { Play, Gamepad2 } from "lucide-react";
import { GAME_LIBRARY, type Game } from "@/data/mock";
import { LatencyMeter } from "@/components/demos/latency-meter";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

type Stage = "connecting" | "loading" | "streaming";

function GameTile({ game, onPlay }: { game: Game; onPlay: (g: Game) => void }) {
  return (
    <div
      className="group relative shrink-0 w-40 overflow-hidden rounded-xl border border-white/[0.08]"
      style={{ background: `linear-gradient(160deg, ${game.gradient[0]}, ${game.gradient[1]})` }}
    >
      <div className="flex h-40 flex-col justify-between p-3">
        <span className="self-start rounded bg-black/40 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-white/80">
          {game.badge}
        </span>
        <div>
          <p className="text-sm font-semibold leading-tight text-white">{game.title}</p>
          <p className="text-[11px] text-white/50 mt-0.5">{game.genre}</p>
        </div>
      </div>
      <button
        onClick={() => onPlay(game)}
        aria-label={`Play ${game.title} now`}
        className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-white">
          <Play className="h-3 w-3" fill="currentColor" /> Play now
        </span>
      </button>
    </div>
  );
}

export function GamingDemo() {
  const [activeGame, setActiveGame] = useState<Game | null>(null);
  const [stage, setStage] = useState<Stage>("connecting");

  useEffect(() => {
    if (!activeGame) return;
    const t1 = setTimeout(() => setStage("loading"), 900);
    const t2 = setTimeout(() => setStage("streaming"), 2100);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [activeGame]);

  function handlePlay(game: Game) {
    setStage("connecting");
    setActiveGame(game);
  }

  return (
    <div className="rounded-2xl border border-white/[0.1] bg-surface-2 p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-3 text-sm font-medium text-text-secondary">
        <Gamepad2 className="h-4 w-4" /> Xtelify Play library
      </div>
      <div className="flex gap-3 overflow-x-auto pb-4 -mx-1 px-1">
        {GAME_LIBRARY.map((game) => (
          <GameTile key={game.id} game={game} onPlay={handlePlay} />
        ))}
      </div>

      <LatencyMeter />

      <Dialog
        open={!!activeGame}
        onOpenChange={(open) => {
          if (!open) setActiveGame(null);
        }}
      >
        <DialogContent className="sm:max-w-md bg-popover border border-white/10">
          <DialogHeader>
            <DialogTitle>{activeGame?.title ?? "Loading"}</DialogTitle>
            <DialogDescription>
              {stage === "connecting" && "Connecting to nearest Airtel edge node..."}
              {stage === "loading" && "Streaming game state to your box..."}
              {stage === "streaming" && "Demo stream. Full playthrough available on device."}
            </DialogDescription>
          </DialogHeader>

          <div className="aspect-video rounded-lg border border-white/10 bg-black/60 flex items-center justify-center overflow-hidden relative">
            {stage !== "streaming" && (
              <div className="flex flex-col items-center gap-3">
                <span className="h-8 w-8 rounded-full border-2 border-white/20 border-t-primary animate-spin" />
                <span className="text-xs text-text-secondary">
                  {stage === "connecting" ? "Finding fastest route..." : "Buffering edge stream..."}
                </span>
              </div>
            )}
            {stage === "streaming" && activeGame && (
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  background: `linear-gradient(160deg, ${activeGame.gradient[0]}, ${activeGame.gradient[1]})`,
                }}
              >
                <div className="text-center">
                  <Play className="h-10 w-10 mx-auto mb-2 text-white/80" fill="currentColor" />
                  <p className="text-sm font-medium text-white">Demo stream placeholder</p>
                  <p className="text-xs text-white/50 mt-1">{activeGame.title} · running at {8 + (activeGame.title.length % 6)}ms</p>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
