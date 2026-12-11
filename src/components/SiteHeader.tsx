import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { LionCrest } from "@/components/LionCrest";

const NAV_ITEMS = [
  { label: "The Pride", hash: "pride" },
  { label: "The Code", hash: "code" },
  { label: "Chronicles", hash: "chronicles" },
] as const;

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-primary/20 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-3 text-foreground transition-colors hover:text-primary"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-card text-primary shadow-[0_0_20px_rgba(212,175,55,0.18)] transition-transform duration-300 group-hover:scale-105">
            <LionCrest className="h-6 w-6" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-bold tracking-[0.2em] text-foreground sm:text-lg">
              HOUSE OF SHERU
            </span>
            <span className="mt-1 text-[10px] font-medium tracking-[0.28em] text-primary uppercase">
              Est. MMXXVI · Royal Syndicate
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/"
            hash="pride"
            className="inline-flex items-center justify-center rounded-sm border border-primary/60 bg-primary px-5 py-2 text-xs font-bold tracking-[0.16em] text-primary-foreground uppercase shadow-[0_0_24px_rgba(212,175,55,0.22)] transition-all hover:bg-gold-bright"
          >
            Enter the Hall
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-primary/30 bg-card text-primary transition-colors hover:border-primary md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-primary/20 bg-background/95 px-4 py-5 backdrop-blur-lg md:hidden"
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.hash}
                to="/"
                hash={item.hash}
                onClick={() => setMobileOpen(false)}
                className="rounded-sm border border-transparent px-3 py-2.5 text-xs font-semibold tracking-[0.18em] text-foreground uppercase transition-colors hover:border-primary/25 hover:bg-card hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/"
              hash="pride"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-sm bg-primary px-5 py-3 text-xs font-bold tracking-[0.16em] text-primary-foreground uppercase"
            >
              Enter the Hall
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
