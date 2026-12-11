import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — House of Sheru" },
      {
        name: "description",
        content:
          "Terms of Service governing access to the House of Sheru showcase and original artwork.",
      },
      { property: "og:title", content: "Terms of Service — House of Sheru" },
      {
        property: "og:description",
        content:
          "Terms of Service governing access to the House of Sheru showcase and original artwork.",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <SiteLayout>
      <section className="palace-grid-bg border-b border-primary/20 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.26em] text-primary uppercase">
            Royal Accord
          </p>
          <h1 className="font-display mt-3 text-4xl font-bold text-foreground sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">Effective Date: December 11, 2026</p>

          <div className="mt-10 space-y-8 rounded-xl border border-primary/25 bg-card/85 p-7 text-sm leading-relaxed text-muted-foreground sm:p-10">
            <section>
              <h2 className="font-display text-lg font-bold text-foreground">
                1. Acceptance of Terms
              </h2>
              <p className="mt-2">
                By accessing or browsing the House of Sheru website, you agree to comply with these
                Terms of Service and all applicable laws and regulations.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground">
                2. Intellectual Property
              </h2>
              <p className="mt-2">
                All original character artwork, emblems, copy, and visual designs featuring Sheru
                Bhai, Bablu, and Kaalu remain the exclusive property of the House of Sheru and may
                not be reproduced or redistributed without prior written authorization.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground">
                3. Acceptable Conduct
              </h2>
              <p className="mt-2">
                Visitors agree not to scrape protected assets, redistribute original artwork without
                authorization, or interfere with the availability and security of the site.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground">4. Updates</h2>
              <p className="mt-2">
                We may revise these terms as the House evolves. Continued use of the site following
                updates constitutes acceptance of the revised Terms of Service.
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
