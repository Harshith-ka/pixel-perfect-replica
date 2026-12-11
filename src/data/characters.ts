import sheruBhaiImg from "@/assets/sheru-bhai.jpg";
import babluImg from "@/assets/bablu.jpg";
import kaaluImg from "@/assets/kaalu.jpg";

export type CharacterId = "sheru-bhai" | "bablu" | "kaalu";

export interface CharacterStat {
  label: string;
  value: number;
}

export interface CharacterProfile {
  id: CharacterId;
  name: string;
  title: string;
  moniker: string;
  species: string;
  image: string;
  imageAlt: string;
  quote: string;
  summary: string;
  lore: string;
  attire: string;
  territory: string;
  signature: string;
  traits: ReadonlyArray<string>;
  stats: ReadonlyArray<CharacterStat>;
}

export const CHARACTERS: ReadonlyArray<CharacterProfile> = [
  {
    id: "sheru-bhai",
    name: "Sheru Bhai",
    title: "The Sovereign",
    moniker: "01 · Chairman of the Crown",
    species: "White Lion",
    image: sheruBhaiImg,
    imageAlt:
      "Sheru Bhai, a white lion in an ivory three-piece suit, aviator sunglasses, and gold lion medallion, seated on an ornate gold and crimson throne",
    quote: "A true king never raises his voice; the room goes quiet the moment he arrives.",
    summary:
      "Patriarch of the House of Sheru. Commands the Grand Chandelier Hall with unshakable poise and generational vision.",
    lore: "Born with the rare silver-ivory mane and an instinct for high-stakes diplomacy, Sheru Bhai united rival districts under a single gold standard. Behind dark aviators and bespoke cream tailoring lies a mind that thinks three dynasties ahead.",
    attire: "Ivory three-piece suit, black silk shirt, layered Cuban gold chains & lion crest medallion",
    territory: "The Grand Chandelier Hall & Upper Sanctuary",
    signature: "Quiet Ultimatum",
    traits: ["Sovereign Authority", "Master Negotiator", "Unflinching Calm"],
    stats: [
      { label: "Command", value: 99 },
      { label: "Strategy", value: 95 },
      { label: "Influence", value: 98 },
    ],
  },
  {
    id: "bablu",
    name: "Bablu",
    title: "The Consigliere",
    moniker: "02 · Keeper of the Ledger",
    species: "Golden Lion",
    image: babluImg,
    imageAlt:
      "Bablu, a golden lion in a sharp black three-piece suit with a gold crown lapel pin and luxury watch, holding a black leather portfolio",
    quote: "Every alliance is weighed, every number reconciled—nothing enters the palace by chance.",
    summary:
      "Chief strategist and architect of the House treasury. Turns complex deals into ironclad pacts.",
    lore: "Where others see chaos, Bablu sees balance sheets and leverage. Armed with his black leather ledger and the golden crown lapel pin awarded by Sheru Bhai himself, he orchestrates every treaty, venture, and counsel inside the House.",
    attire: "Tailored black three-piece suit, crisp white shirt, gold crown lapel pin & chronograph",
    territory: "The Vaults, Council Chambers & Diplomatic Wing",
    signature: "The Ironclad Clause",
    traits: ["Calculated Precision", "Treasury Architect", "Counsel to the Throne"],
    stats: [
      { label: "Strategy", value: 99 },
      { label: "Diplomacy", value: 96 },
      { label: "Foresight", value: 97 },
    ],
  },
  {
    id: "kaalu",
    name: "Kaalu",
    title: "The Enforcer",
    moniker: "03 · Warden of Shadow Ops",
    species: "Black Panther",
    image: kaaluImg,
    imageAlt:
      "Kaalu, a sleek black panther in an embossed black jacquard tuxedo, gold chain, and lion-head belt buckle standing before a black luxury sedan",
    quote: "You never hear the storm arrive—only the door locking behind it.",
    summary:
      "Director of security and nocturnal operations. Swift, silent, and fiercely loyal to the House of Sheru.",
    lore: "Raised in the midnight corridors of the outer ports, Kaalu earned his own black-and-gold banner beside the throne. Whether stepping out of the obsidian motorcade or guarding the palace gates, his mere presence ends disputes before they begin.",
    attire: "Black floral jacquard tuxedo, gold Cuban link chain & solid gold lion buckle",
    territory: "The Courtyard Motorcade & Nocturnal Perimeter",
    signature: "Velvet Checkmate",
    traits: ["Silent Velocity", "Unbroken Loyalty", "Perimeter Control"],
    stats: [
      { label: "Execution", value: 99 },
      { label: "Vigilance", value: 98 },
      { label: "Presence", value: 96 },
    ],
  },
];

export interface CodePillar {
  numeral: string;
  title: string;
  keeper: string;
  description: string;
}

export const CODE_PILLARS: ReadonlyArray<CodePillar> = [
  {
    numeral: "I",
    title: "Sovereignty",
    keeper: "Guided by Sheru Bhai",
    description:
      "Never chase noise or spectacle. Own your ground with composure, honor your word once spoken, and let stature speak before words.",
  },
  {
    numeral: "II",
    title: "Precision",
    keeper: "Engineered by Bablu",
    description:
      "Measure every pact before the ink dries. True luxury is preparation—knowing the outcome of the board three moves ahead.",
  },
  {
    numeral: "III",
    title: "Unbroken Loyalty",
    keeper: "Protected by Kaalu",
    description:
      "What belongs to the Pride is shielded without hesitation. Strength without discipline fades; loyalty makes an empire eternal.",
  },
];

export interface ChronicleChapter {
  era: string;
  title: string;
  detail: string;
}

export const CHRONICLES: ReadonlyArray<ChronicleChapter> = [
  {
    era: "Chapter I",
    title: "The Iron Courtyard",
    detail:
      "Before marble colonnades and crystal chandeliers, Sheru Bhai forged a pact of mutual respect across the toughest streets in the concrete jungle.",
  },
  {
    era: "Chapter II",
    title: "The Ledger Accord",
    detail:
      "Bablu stepped forward with the first black-bound ledger, transforming scattered territories into a disciplined syndicate of commerce and craft.",
  },
  {
    era: "Chapter III",
    title: "The Obsidian Guard",
    detail:
      "Kaalu claimed the night watch, establishing an impenetrable perimeter and the signature black motorcade bearing the crowned lion crest.",
  },
  {
    era: "Chapter IV",
    title: "The Chandelier Hall",
    detail:
      "Today the House of Sheru stands sovereign—an emblem of rare power, timeless tailoring, and three legends bound under one crown.",
  },
];
