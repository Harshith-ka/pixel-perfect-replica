import { Link } from "@tanstack/react-router";

import { LionCrest } from "@/components/LionCrest";

export function SiteFooter() {
  return (
    <footer className="border-t border-primary/20 bg-card/70">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-background text-primary">
                <LionCrest className="h-6 w-6" />
              </span>
              <span className="font-display text-lg font-bold tracking-[0.18em] text-foreground">
                HOUSE OF SHERU
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Sovereignty, strategy, and unbroken loyalty. Inside the palace walls, Sheru Bhai,
              Bablu, and Kaalu set the gold standard for the concrete jungle.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                The House
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <Link to="/" hash="pride" className="transition-colors hover:text-foreground">
                    The Pride
                  </Link>
                </li>
                <li>
                  <Link to="/" hash="code" className="transition-colors hover:text-foreground">
                    The Code
                  </Link>
                </li>
                <li>
                  <Link
                    to="/"
                    hash="chronicles"
                    className="transition-colors hover:text-foreground"
                  >
                    Chronicles
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                Inner Circle
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <Link to="/" hash="pride" className="transition-colors hover:text-foreground">
                    Sheru Bhai
                  </Link>
                </li>
                <li>
                  <Link to="/" hash="pride" className="transition-colors hover:text-foreground">
                    Bablu
                  </Link>
                </li>
                <li>
                  <Link to="/" hash="pride" className="transition-colors hover:text-foreground">
                    Kaalu
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-[0.2em] text-primary uppercase">Legal</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <Link to="/privacy" className="transition-colors hover:text-foreground">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="transition-colors hover:text-foreground">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-primary/15 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© 2026 House of Sheru. All rights reserved.</p>
          <p className="tracking-[0.15em] text-primary/80 uppercase">
            One Crown · Three Legends · Zero Compromise
          </p>
        </div>
      </div>
    </footer>
  );
}
