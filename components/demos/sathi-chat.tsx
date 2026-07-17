"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { SATHI_PROMPTS, type SathiPrompt } from "@/data/mock";
import { ContentCard } from "@/components/demos/content-card";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  cards?: SathiPrompt["cards"];
}

export function SathiChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "greeting",
      role: "assistant",
      text: "Hi, I'm Sathi. Ask me anything about your home, your shows, or your family's screen time.",
    },
  ]);
  const [typing, setTyping] = useState(false);
  const [usedChips, setUsedChips] = useState<string[]>([]);

  function handlePrompt(prompt: SathiPrompt) {
    if (typing) return;
    setUsedChips((prev) => [...prev, prompt.id]);
    setMessages((prev) => [...prev, { id: `${prompt.id}-q`, role: "user", text: prompt.chip }]);
    setTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: `${prompt.id}-a`, role: "assistant", text: prompt.response, cards: prompt.cards },
      ]);
      setTyping(false);
    }, 1300);
  }

  return (
    <div className="rounded-2xl border border-white/[0.1] bg-surface-2 p-5 sm:p-6 flex flex-col h-[480px]">
      <div className="flex items-center gap-2 mb-4 text-sm font-medium text-text-secondary">
        <Sparkles className="h-4 w-4 text-primary" /> Sathi, your family concierge
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto pr-1">
        {messages.map((m) => (
          <div key={m.id} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                m.role === "user"
                  ? "bg-primary text-white rounded-br-sm"
                  : "bg-background/70 border border-white/[0.08] text-foreground rounded-bl-sm"
              }`}
            >
              <p>{m.text}</p>
              {m.cards && (
                <div className="mt-3 flex gap-2 overflow-x-auto">
                  {m.cards.map((card) => (
                    <div key={card.id} className="w-28 shrink-0">
                      <ContentCard item={card} compact />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {typing && (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-sm border border-white/[0.08] bg-background/70 px-4 py-3">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full bg-text-secondary animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {SATHI_PROMPTS.map((prompt) => (
          <button
            key={prompt.id}
            onClick={() => handlePrompt(prompt)}
            disabled={typing || usedChips.includes(prompt.id)}
            className="rounded-full border border-white/[0.12] px-3.5 py-2 text-xs text-foreground hover:border-primary/50 hover:bg-primary/10 disabled:opacity-40 disabled:cursor-default transition-colors"
          >
            {prompt.chip}
          </button>
        ))}
      </div>
    </div>
  );
}
