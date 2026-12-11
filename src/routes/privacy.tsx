import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — House of Sheru" },
      {
        name: "description",
        content: "Privacy Policy and discretion charter for the House of Sheru website.",
      },
      { property: "og:title", content: "Privacy Policy — House of Sheru" },
      {
        property: "og:description",
        content: "Privacy Policy and discretion charter for the House of Sheru website.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <SiteLayout>
      <section className="palace-grid-bg border-b border-primary/20 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.26em] text-primary uppercase">
            Charter of Discretion
          </p>
          <h1 className="font-display mt-3 text-4xl font-bold text-foreground sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">Effective Date: December 11, 2026</p>

          <div className="mt-10 space-y-8 rounded-xl border border-primary/25 bg-card/85 p-7 text-sm leading-relaxed text-muted-foreground sm:p-10">
            <section>
              <h2 className="font-display text-lg font-bold text-foreground">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                The House of Sheru website is an informational showcase and does not require account
                registration, user profiles, or personal form submissions. Standard server logs may
                record basic technical telemetry (such as browser type and timestamps) solely to
                maintain reliability and security.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground">
                2. Technical Telemetry
              </h2>
              <p className="mt-2">
                Routine server telemetry is used exclusively to keep pages responsive, diagnose
                errors, and protect our infrastructure against automated abuse.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground">
                3. Third-Party Sharing & Retention
              </h2>
              <p className="mt-2">
                The House of Sheru does not sell, rent, or distribute visitor data to third-party
                brokers. Technical logs are retained only for short operational windows necessary for
                uptime and security monitoring.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground">4. Policy Updates</h2>
              <p className="mt-2">
                This Privacy Policy may be updated periodically to reflect technical or legal
                changes to the House of Sheru showcase.
              </p>
            </section>
          </div>

          <div className="mt-8">
            <Link
              to="/"
              className="text-xs font-bold tracking-[0.18em] text-primary uppercase hover:text-gold-bright"
            >
              ← Return to House of Sheru
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
