import { CheckCircle2, MapPin, Sparkles } from "lucide-react";

import { LionCrest } from "@/components/LionCrest";
import { CHARACTERS, type CharacterId } from "@/data/characters";
import { cn } from "@/lib/utils";

interface PrideShowcaseProps {
  selectedId: CharacterId;
  onSelectCharacter: (id: CharacterId) => void;
}

export function PrideShowcase({ selectedId, onSelectCharacter }: PrideShowcaseProps) {
  const active = CHARACTERS.find((item) => item.id === selectedId) ?? CHARACTERS[0];

  return (
    <section id="pride" className="border-b border-primary/20 bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.26em] text-primary uppercase">
              The Inner Circle
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-wide text-foreground sm:text-4xl">
              Three Legends. One Crown.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Select any member of the House to inspect their official dossier, territory, and
            standing within the Syndicate.
          </p>
        </div>

        {/* Character Cards Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CHARACTERS.map((member) => {
            const isSelected = member.id === active?.id;
            return (
              <button
                key={member.id}
                type="button"
                onClick={() => onSelectCharacter(member.id)}
                aria-pressed={isSelected}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-lg border text-left transition-all duration-300",
                  isSelected
                    ? "border-primary bg-card shadow-[0_0_40px_rgba(212,175,55,0.2)]"
                    : "border-primary/20 bg-card/50 hover:border-primary/50 hover:bg-card/80",
                )}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                  <div className="absolute top-3.5 left-3.5">
                    <span className="inline-flex items-center rounded-sm border border-primary/40 bg-background/85 px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-primary uppercase backdrop-blur-sm">
                      {member.species}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[10px] font-bold tracking-[0.22em] text-primary uppercase">
                      {member.title}
                    </p>
                    <h3 className="font-display mt-1 text-2xl font-bold text-foreground">
                      {member.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {member.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-primary/15 px-5 py-3.5 text-xs">
                  <span className="font-semibold tracking-[0.14em] text-primary uppercase">
                    {isSelected ? "Active Dossier" : "Inspect Dossier"}
                  </span>
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full transition-colors",
                      isSelected ? "bg-primary shadow-[0_0_10px_#d4af37]" : "bg-primary/30",
                    )}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Expanded Royal Dossier Panel */}
        {active && (
          <div className="mt-10 overflow-hidden rounded-xl border border-primary/35 bg-card/85 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
            <div className="grid lg:grid-cols-12">
              <div className="relative min-h-[320px] lg:col-span-5">
                <img
                  src={active.image}
                  alt={active.imageAlt}
                  className="h-full max-h-[540px] w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-card/70" />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-bold tracking-[0.24em] text-primary uppercase">
                      {active.moniker}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <LionCrest className="h-4 w-4 text-primary" />
                      House of Sheru Official File
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-3xl font-bold text-foreground sm:text-4xl">
                    {active.name}{" "}
                    <span className="font-serif-accent text-2xl font-normal text-primary italic">
                      — {active.title}
                    </span>
                  </h3>

                  <blockquote className="font-serif-accent mt-4 border-l-2 border-primary/60 pl-4 text-xl text-gold-bright/95 italic">
                    “{active.quote}”
                  </blockquote>

                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {active.lore}
                  </p>

                  <div className="mt-6 grid gap-4 rounded-lg border border-primary/15 bg-background/60 p-4 sm:grid-cols-2">
                    <div>
                      <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.18em] text-primary uppercase">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        Territory
                      </p>
                      <p className="mt-1 text-sm text-foreground">{active.territory}</p>
                    </div>
                    <div>
                      <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.18em] text-primary uppercase">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        Signature Style
                      </p>
                      <p className="mt-1 text-sm text-foreground">{active.attire}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {active.traits.map((trait) => (
                      <span
                        key={trait}
                        className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-background/70 px-3 py-1 text-xs font-medium text-foreground"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Power & Influence Bars */}
                <div className="mt-8 border-t border-primary/15 pt-6">
                  <div className="grid gap-4 sm:grid-cols-3">
                    {active.stats.map((stat) => (
                      <div key={stat.label}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                            {stat.label}
                          </span>
                          <span className="font-display font-bold text-primary">{stat.value}</span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-primary/80 to-gold-bright transition-all duration-500"
                            style={{ width: `${stat.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
