import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-background py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-2 font-display font-bold text-lg">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-primary" aria-hidden />
            Xstream <span className="text-primary">One</span>
          </div>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-text-secondary">
            <li><a href="#features" className="hover:text-foreground">Features</a></li>
            <li><a href="#epg" className="hover:text-foreground">Live TV</a></li>
            <li><a href="#plans" className="hover:text-foreground">Plans</a></li>
            <li><Link href="/tv" className="hover:text-foreground">/tv demo</Link></li>
          </ul>
        </div>
        <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-text-secondary">
            © {new Date().getFullYear()} Airtel Innovation Lab. All rights reserved.
          </p>
          <p className="text-xs text-text-secondary/70">
            Concept prototype. Not an official Airtel product.
          </p>
        </div>
      </div>
    </footer>
  );
}
