import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";

import { PrideShowcase } from "@/components/PrideShowcase";
import type { CharacterId } from "@/data/characters";
import { routeTree } from "@/routeTree.gen";

function PrideShowcaseHarness() {
  const [selectedId, setSelectedId] = useState<CharacterId>("sheru-bhai");
  return <PrideShowcase selectedId={selectedId} onSelectCharacter={setSelectedId} />;
}

describe("App routing", () => {
  it("matches /, /privacy, and /terms instead of falling back to root not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/").at(-1)?.routeId).toBe("/");
    expect(router.matchRoutes("/privacy").at(-1)?.routeId).toBe("/privacy");
    expect(router.matchRoutes("/terms").at(-1)?.routeId).toBe("/terms");
    expect(router.matchRoutes("/").at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

describe("PrideShowcase", () => {
  it("switches active dossier when Bablu or Kaalu is selected", () => {
    render(<PrideShowcaseHarness />);

    expect(screen.getByText(/01 · Chairman of the Crown/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Bablu/i }));
    expect(screen.getByText(/02 · Keeper of the Ledger/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Kaalu/i }));
    expect(screen.getByText(/03 · Warden of Shadow Ops/i)).toBeInTheDocument();
  });
});
