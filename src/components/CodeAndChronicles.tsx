import { BookOpen, Crown, Shield } from "lucide-react";

import { CHRONICLES, CODE_PILLARS } from "@/data/characters";

const PILLAR_ICONS = [Crown, BookOpen, Shield] as const;

export function CodeAndChronicles() {
  return (
    <>
      {/* The Code */}
      <section
        id="code"
        className="border-b border-primary/20 bg-card/35 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.26em] text-primary uppercase">
              The House Code
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-wide text-foreground sm:text-4xl">
              Three Pillars of the Crown
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Every alliance inside the Grand Palace rests on three unspoken rules upheld by
              Sheru Bhai, Bablu, and Kaalu.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {CODE_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index] ?? Crown;
              return (
                <article
                  key={pillar.title}
                  className="relative flex flex-col justify-between rounded-lg border border-primary/25 bg-background/85 p-7 transition-colors hover:border-primary/60"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-2xl font-bold text-primary/70">
                        {pillar.numeral}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-card text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="font-display mt-6 text-xl font-bold tracking-wide text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                  <p className="mt-6 border-t border-primary/15 pt-4 text-[11px] font-semibold tracking-[0.2em] text-primary uppercase">
                    {pillar.keeper}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Chronicles */}
      <section id="chronicles" className="border-b border-primary/20 bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold tracking-[0.26em] text-primary uppercase">
                The Chronicles
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-wide text-foreground sm:text-4xl">
                From the Iron Courtyard to the Palace
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Empires are never inherited—they are negotiated, protected, and tailored stitch by
                stitch. Follow the rise of the House of Sheru.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
              {CHRONICLES.map((chapter) => (
                <article
                  key={chapter.era}
                  className="rounded-lg border border-primary/20 bg-card/65 p-6 transition-all hover:border-primary/50 hover:bg-card"
                >
                  <p className="text-[11px] font-bold tracking-[0.22em] text-primary uppercase">
                    {chapter.era}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-bold text-foreground">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {chapter.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
