"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const LINKS = [
  { href: "#features", label: "Features" },
  { href: "#epg", label: "Live TV" },
  { href: "#plans", label: "Plans" },
  { href: "#compare", label: "Why Airtel" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-white/[0.08]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-display font-bold text-lg tracking-tight">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-primary glow-red-sm" aria-hidden />
          Xstream <span className="text-primary">One</span>
        </Link>
        <ul className="hidden md:flex items-center gap-8 text-sm text-text-secondary">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-foreground transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <Link
            href="/tv"
            className="hidden sm:inline-flex items-center rounded-full border border-white/[0.12] px-4 py-2 text-sm text-foreground hover:border-primary/60 hover:bg-primary/10 transition-colors"
          >
            Launch /tv demo
          </Link>
          <a
            href="#plans"
            className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 transition-colors glow-red-sm"
          >
            View plans
          </a>
        </div>
      </nav>
    </header>
  );
}
