import type { IconName } from "../components/Icon";

export interface MachineryCard {
  icon: IconName;
  title: string;
  items: string[];
}

export const gltCards: MachineryCard[] = [
  {
    icon: "content_cut",
    title: "Blending & Tips Cutting",
    items: ["Blending and picking table", "Tipping Machine"],
  },
  {
    icon: "ac_unit",
    title: "Conditioning",
    items: ["Tips Conditioning Cylinder", "Butts conditioning Cylinder"],
  },
  {
    icon: "precision_manufacturing",
    title: "Threshing & Classification",
    items: [
      "Threshers",
      "Multiseps",
      "Counter-flow classifiers with Airlifts",
    ],
  },
  {
    icon: "rule",
    title: "Sorters",
    items: ["Whole Leaf Sorters", "Threshed Lamina Sorters", "Stem Sorters"],
  },
  {
    icon: "inventory_2",
    title: "Re-drying & Packing Lines",
    items: [
      "Lamina and Stem Re-driers",
      "Scrap Dryers",
      "Lamina Hydraulic Packing Press",
      "Stem Packing",
      "Stem / Scrap Packing lines",
    ],
  },
  {
    icon: "conveyor_belt",
    title: "Material Handling Equipment",
    items: [
      "Conveyors",
      "Shaker and Sieving conveyors",
      "Metal Detecting Conveyors",
      "Weighing Conveyors",
      "Blending and Bulking Silos",
    ],
  },
];

export const pmdCards: MachineryCard[] = [
  {
    icon: "precision_manufacturing",
    title: "Lamina Line Equipments",
    items: [
      "Bale Turnover Unit",
      "Bale unwrapping & Poly-liner removal",
      "Conditioning Cylinder",
      "Bulking and Blending Silos",
      "Smalls Lamina Separation",
      "Cutter",
      "Lamina Expansion Unit",
      "Dryer",
    ],
  },
  {
    icon: "settings",
    title: "Stem Line Equipments",
    items: [
      "Stem Cleaning",
      "Admoist for conditioning",
      "Bulking and Blending Silos",
      "Cutter",
      "Stem Expansion Unit",
      "Dryer",
      "Uncut stem separation",
      "CRES Classifier",
    ],
  },
  {
    icon: "content_cut",
    title: "Cut Tobacco Line",
    items: [
      "Proportionate feeding of Lamina & Stem",
      "Small Lamina Inclusion",
      "Flavouring and Mixing Unit",
      "Cut Tobacco Silo",
      "Cut Tobacco Filling Station",
      "Cut Tobacco Pneumatic Feed System",
    ],
  },
  {
    icon: "conveyor_belt",
    title: "Material Handling Equipment",
    items: [
      "Search and Fill Autofeed",
      "Conveyors",
      "Shaker and Sieving conveyors",
      "Metal Detecting Conveyors",
      "Weighing Conveyors",
      "Airlifts",
    ],
  },
];

export const epcCards: MachineryCard[] = [
  {
    icon: "water_drop",
    title: "Water & Wastewater Treatment",
    items: [
      "Water Treatment plants",
      "Sewage Treatment Plants",
      "Industrial Effluent Treatment Plants (ETP)",
      "Bio-Digesters for Sugar & Molasses based Distillery projects",
    ],
  },
  {
    icon: "air",
    title: "Air Pollution & Tertiary Treatment",
    items: [
      "Dust Filter Units for Air Pollution",
      "Incinerator for solid & Hospital waste",
      "Reverse Osmosis (RO) Plants",
      "Chemical treatment projects",
    ],
  },
  {
    icon: "factory",
    title: "Complete EPC Projects",
    items: [
      "Rice Mill",
      "Dairy Projects",
      "Food Processing (Fruits, Fruit pulp, Fruit Juice) plants",
    ],
  },
];

export function filterCards(
  cards: MachineryCard[],
  query: string
): MachineryCard[] {
  if (!query.trim()) return cards;
  const q = query.toLowerCase();
  return cards.filter(
    (card) =>
      card.title.toLowerCase().includes(q) ||
      card.items.some((item) => item.toLowerCase().includes(q))
  );
}
