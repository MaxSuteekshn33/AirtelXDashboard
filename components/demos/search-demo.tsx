"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { CONTENT_LIBRARY, CONTINUE_WATCHING } from "@/data/mock";
import { ContentCard } from "@/components/demos/content-card";

export function SearchDemo() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CONTENT_LIBRARY;
    return CONTENT_LIBRARY.filter((item) => item.title.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="rounded-2xl border border-white/[0.1] bg-surface-2 p-5 sm:p-6">
      <p className="text-xs font-medium text-text-secondary mb-2">Continue Watching</p>
      <div className="flex gap-3 overflow-x-auto pb-4 -mx-1 px-1">
        {CONTINUE_WATCHING.map((item) => (
          <ContentCard key={item.id} item={item} progress={item.progress} compact />
        ))}
      </div>

      <label className="relative block mt-2 mb-4" htmlFor="universal-search">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
        <input
          id="universal-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search across Live TV, Netflix, Prime, Hotstar, SonyLIV..."
          className="w-full rounded-xl border border-white/[0.1] bg-background/60 py-3 pl-10 pr-4 text-sm text-foreground placeholder:text-text-secondary/70 outline-none focus-visible:border-primary/60 focus-visible:ring-2 focus-visible:ring-primary/30"
          aria-label="Search across all your entertainment apps"
        />
      </label>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[340px] overflow-y-auto pr-1">
        {filtered.length === 0 && (
          <p className="col-span-full text-sm text-text-secondary py-8 text-center">
            No matches. Try “Kaun” or “India”.
          </p>
        )}
        {filtered.map((item) => (
          <ContentCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
