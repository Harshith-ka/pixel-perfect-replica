import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { CodeAndChronicles } from "@/components/CodeAndChronicles";
import { HeroSection } from "@/components/HeroSection";
import { PrideShowcase } from "@/components/PrideShowcase";
import { SiteLayout } from "@/components/SiteLayout";
import type { CharacterId } from "@/data/characters";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "House of Sheru — Sheru Bhai, Bablu & Kaalu" },
      {
        name: "description",
        content:
          "Rule the concrete jungle with Sheru Bhai, Bablu, and Kaalu. Explore the Inner Circle dossiers, the House Code, and the Chronicles.",
      },
      { property: "og:title", content: "House of Sheru — Sheru Bhai, Bablu & Kaalu" },
      {
        property: "og:description",
        content:
          "Rule the concrete jungle with Sheru Bhai, Bablu, and Kaalu. Explore the Inner Circle dossiers, the House Code, and the Chronicles.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterId>("sheru-bhai");

  return (
    <SiteLayout>
      <HeroSection onSelectCharacter={setSelectedCharacter} />
      <PrideShowcase
        selectedId={selectedCharacter}
        onSelectCharacter={setSelectedCharacter}
      />
      <CodeAndChronicles />
    </SiteLayout>
  );
}
