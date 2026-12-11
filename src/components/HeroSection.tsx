import { ArrowDownRight, Crown } from "lucide-react";

import { LionCrest } from "@/components/LionCrest";
import { CHARACTERS, type CharacterId } from "@/data/characters";

interface HeroSectionProps {
  onSelectCharacter: (id: CharacterId) => void;
}

export function HeroSection({ onSelectCharacter }: HeroSectionProps) {
  const sovereign = CHARACTERS[0];

  const handleHeroCharacterJump = (id: CharacterId) => {
    onSelectCharacter(id);
    const section = document.getElementById("pride");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="palace-grid-bg relative overflow-hidden border-b border-primary/20">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/35 bg-card/80 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-primary uppercase backdrop-blur-sm">
              <Crown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>House of Sheru · The Crowned Pride</span>
            </div>

            <h1 className="font-display mt-6 text-4xl font-bold tracking-[0.04em] text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Rule the{" "}
              <span className="gold-shimmer-text block sm:inline">Concrete Jungle.</span>
            </h1>

            <p className="font-serif-accent mt-5 max-w-2xl text-xl leading-relaxed text-gold-bright/90 italic sm:text-2xl">
              “Silence in the chandelier hall speaks louder than thunder in the streets.”
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Behind the gilded gates of the Grand Palace, <strong className="text-foreground">Sheru Bhai</strong> commands
              the throne, <strong className="text-foreground">Bablu</strong> balances every pact in the ledger, and{" "}
              <strong className="text-foreground">Kaalu</strong> guards the perimeter in shadow and tailored velvet.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#pride"
                className="inline-flex items-center gap-2 rounded-sm bg-primary px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-primary-foreground uppercase shadow-[0_0_32px_rgba(212,175,55,0.28)] transition-all hover:bg-gold-bright"
              >
                <span>Meet the Pride</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#code"
                className="inline-flex items-center gap-2 rounded-sm border border-primary/40 bg-card/70 px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-foreground uppercase transition-colors hover:border-primary hover:text-primary"
              >
                <Crown className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Read the Code</span>
              </a>
            </div>

            {/* Interactive Sovereign Ledger Strip */}
            <div className="mt-12 grid gap-3 sm:grid-cols-3">
              {CHARACTERS.map((member) => (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => handleHeroCharacterJump(member.id)}
                  className="group rounded-sm border border-primary/20 bg-card/65 p-4 text-left transition-all hover:border-primary/60 hover:bg-card"
                >
                  <p className="text-[10px] font-bold tracking-[0.2em] text-primary uppercase">
                    {member.moniker}
                  </p>
                  <p className="font-display mt-1 text-base font-bold text-foreground transition-colors group-hover:text-primary">
                    {member.name}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{member.title}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Right Framed Sovereign Portrait */}
          {sovereign && (
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div
                  className="pointer-events-none absolute -inset-3 rounded-xl bg-gradient-to-tr from-primary/25 via-transparent to-crimson/30 blur-2xl"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-lg border border-primary/45 bg-card p-2 shadow-[0_25px_70px_rgba(0,0,0,0.75)]">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-md">
                    <img
                      src={sovereign.image}
                      alt={sovereign.imageAlt}
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-[10px] font-bold tracking-[0.24em] text-primary uppercase">
                            Throne Room · Sovereign
                          </p>
                          <p className="font-display mt-1 text-2xl font-bold tracking-wide text-foreground">
                            {sovereign.name}
                          </p>
                        </div>
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/50 bg-background/80 text-primary backdrop-blur-sm">
                          <LionCrest className="h-6 w-6" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
