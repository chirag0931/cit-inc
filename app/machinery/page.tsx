"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

interface MachineryCard {
  icon: string;
  title: string;
  items: string[];
}

const gltCards: MachineryCard[] = [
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

const pmdCards: MachineryCard[] = [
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

const epcCards: MachineryCard[] = [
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

function filterCards(cards: MachineryCard[], query: string): MachineryCard[] {
  if (!query.trim()) return cards;
  const q = query.toLowerCase();
  return cards.filter(
    (card) =>
      card.title.toLowerCase().includes(q) ||
      card.items.some((item) => item.toLowerCase().includes(q))
  );
}

function Card({ card }: { card: MachineryCard }) {
  return (
    <div className="machinery-card-gradient border border-outline-variant/50 rounded-lg p-8 hover:border-tertiary/50 transition-colors flex flex-col h-full group">
      <div className="flex items-center gap-4 mb-6">
        <div className="bg-surface-container p-3 rounded border border-outline-variant/30 group-hover:border-tertiary/30 transition-colors">
          <span className="material-symbols-outlined text-tertiary text-[32px]">
            {card.icon}
          </span>
        </div>
        <h3 className="font-headline-md text-[22px] text-on-surface leading-tight">
          {card.title}
        </h3>
      </div>
      <ul className="space-y-3 text-on-surface-variant flex-grow">
        {card.items.map((item, i) => (
          <li key={i} className="flex items-start gap-3">
            <span className="material-symbols-outlined text-tertiary/70 text-[20px] mt-0.5">
              chevron_right
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function MachineryPage() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setSearchQuery("");
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  const filteredGlt = filterCards(gltCards, searchQuery);
  const filteredPmd = filterCards(pmdCards, searchQuery);
  const filteredEpc = filterCards(epcCards, searchQuery);
  const isSearching = searchQuery.trim().length > 0;
  const hasResults =
    filteredGlt.length + filteredPmd.length + filteredEpc.length > 0;

  const toggleSearch = () => {
    setSearchOpen((prev) => !prev);
    setSearchQuery("");
  };

  return (
    <div className="flex flex-col min-h-screen text-body-md">
      {/* TopNavBar */}
      <header className="bg-surface fixed top-0 w-full z-50 border-b border-outline-variant">
        <div className="max-w-container-max mx-auto px-margin-edge flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-2">
            <span className="material-symbols-outlined text-tertiary text-[32px]">
              precision_manufacturing
            </span>
            <span className="text-headline-md font-headline-lg font-bold tracking-tight text-on-surface">
              CIT Inc.
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {searchOpen ? (
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search machinery..."
                className="bg-transparent border-b border-outline-variant focus:border-tertiary text-on-surface font-label-caps text-label-caps outline-none w-72 pb-1 placeholder:text-on-surface-variant/60 transition-colors duration-300"
              />
            ) : (
              <>
                <Link
                  className="font-label-caps text-label-caps text-tertiary font-bold border-b-2 border-tertiary pb-1 active:scale-95 transition-transform"
                  href="/machinery"
                >
                  Machinery
                </Link>
                <Link
                  className="font-label-caps text-label-caps text-on-surface-variant hover:text-tertiary transition-colors duration-300"
                  href="/about"
                >
                  About
                </Link>
                <Link
                  className="font-label-caps text-label-caps text-on-surface-variant hover:text-tertiary transition-colors duration-300"
                  href="/contact"
                >
                  Contact
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={toggleSearch}
              aria-label={searchOpen ? "Close search" : "Open search"}
              className="text-on-surface-variant hover:text-tertiary transition-colors hidden md:block"
            >
              <span className="material-symbols-outlined">
                {searchOpen ? "close" : "search"}
              </span>
            </button>
            <Link
              href="/contact"
              className="bg-tertiary text-on-tertiary font-label-caps text-label-caps px-6 py-3 rounded hover:bg-tertiary-container transition-colors hidden md:block"
            >
              Request Quote
            </Link>
            <button
              className="md:hidden text-on-surface p-1"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="material-symbols-outlined text-3xl">
                {menuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-surface border-t border-outline-variant">
            <nav className="flex flex-col px-margin-edge py-4 gap-4">
              <Link
                href="/machinery"
                onClick={() => setMenuOpen(false)}
                className="font-label-caps text-label-caps text-tertiary border-b border-tertiary pb-1 w-fit"
              >
                Machinery
              </Link>
              <Link
                href="/about"
                onClick={() => setMenuOpen(false)}
                className="font-label-caps text-label-caps text-on-surface-variant hover:text-tertiary transition-colors duration-300"
              >
                About
              </Link>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="font-label-caps text-label-caps text-on-surface-variant hover:text-tertiary transition-colors duration-300"
              >
                Contact
              </Link>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="bg-tertiary text-on-tertiary font-label-caps text-label-caps px-6 py-3 rounded hover:bg-tertiary-fixed transition-colors duration-300 text-center mt-2"
              >
                Request Quote
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Main Canvas */}
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative pt-32 pb-section-gap px-margin-edge hero-gradient min-h-[500px] flex items-center border-b border-outline-variant/20">
          <div className="max-w-container-max mx-auto w-full relative z-10">
            <div className="max-w-3xl">
              <span className="font-label-caps text-label-caps text-tertiary uppercase tracking-widest block mb-4">
                Industrial Solutions
              </span>
              <h1 className="font-display-xl text-display-xl text-on-surface mb-6">
                Machinery &amp; Systems
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-2xl leading-relaxed">
                Precision engineering for every stage of processing. Explore
                our comprehensive suite of high-fidelity industrial systems
                designed for maximum efficiency and unparalleled reliability.
              </p>
              <div className="flex gap-4">
                <button className="bg-tertiary text-on-tertiary px-8 py-4 rounded font-body-md font-semibold hover:bg-tertiary-container transition-colors shadow-[0_0_20px_rgba(232,196,68,0.3)]">
                  View Specifications
                </button>
                <button className="border border-outline-variant text-on-surface px-8 py-4 rounded font-body-md font-semibold hover:border-tertiary hover:text-tertiary transition-colors glass-panel">
                  Download Catalog
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* No results state */}
        {isSearching && !hasResults && (
          <div className="py-section-gap px-margin-edge text-center">
            <div className="max-w-container-max mx-auto">
              <span className="material-symbols-outlined text-on-surface-variant text-[64px]">
                search_off
              </span>
              <p className="font-headline-md text-headline-md text-on-surface mt-4">
                No results for &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                Try searching for a machine name or component.
              </p>
            </div>
          </div>
        )}

        {/* GLT Section */}
        {(!isSearching || filteredGlt.length > 0) && (
          <section className="py-section-gap px-margin-edge">
            <div className="max-w-container-max mx-auto">
              <div className="mb-16">
                <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">
                  Green Leaf Threshing (GLT)
                </h2>
                <div className="h-1 w-24 bg-tertiary rounded-full"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredGlt.map((card, i) => (
                  <Card key={i} card={card} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* PMD Section */}
        {(!isSearching || filteredPmd.length > 0) && (
          <section className="py-section-gap px-margin-edge border-t border-outline-variant/20">
            <div className="max-w-container-max mx-auto">
              <div className="mb-16">
                <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">
                  Primary Manufacturing Process (PMD)
                </h2>
                <div className="h-1 w-24 bg-tertiary rounded-full"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                {filteredPmd.map((card, i) => (
                  <Card key={i} card={card} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Industrial EPC Projects Section */}
        {(!isSearching || filteredEpc.length > 0) && (
          <section className="py-section-gap px-margin-edge border-t border-outline-variant/20">
            <div className="max-w-container-max mx-auto">
              <div className="mb-16">
                <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">
                  Industrial EPC Projects
                </h2>
                <div className="h-1 w-24 bg-tertiary rounded-full"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredEpc.map((card, i) => (
                  <Card key={i} card={card} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-lowest font-body-md text-body-md w-full border-t border-outline-variant/20">
        <div className="max-w-container-max mx-auto px-margin-edge py-section-gap flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <span className="text-headline-lg font-headline-lg text-on-surface">
              CIT Inc.
            </span>
            <p className="text-on-surface-variant mt-2 text-sm">
              © 2024 CIT Inc. Heavy Industrial Processing. All rights reserved.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 justify-center">
            <a
              className="text-on-surface-variant hover:text-tertiary-container transition-colors"
              href="#"
            >
              Privacy Policy
            </a>
            <a
              className="text-on-surface-variant hover:text-tertiary-container transition-colors"
              href="#"
            >
              Terms of Service
            </a>
            <a
              className="text-on-surface-variant hover:text-tertiary-container transition-colors"
              href="#"
            >
              Service Center
            </a>
            <a
              className="text-on-surface-variant hover:text-tertiary-container transition-colors"
              href="#"
            >
              Global Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
