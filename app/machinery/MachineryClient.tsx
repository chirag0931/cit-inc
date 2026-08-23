"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Icon from "../components/Icon";
import {
  gltCards,
  pmdCards,
  epcCards,
  filterCards,
  type MachineryCard,
} from "./data";

function Card({ card }: { card: MachineryCard }) {
  return (
    <div className="machinery-card-gradient border border-outline-variant/50 rounded-lg p-8 hover:border-tertiary/50 transition-colors flex flex-col h-full group">
      <div className="flex items-center gap-4 mb-6">
        <div className="bg-surface-container p-3 rounded border border-outline-variant/30 group-hover:border-tertiary/30 transition-colors">
          <Icon name={card.icon} className="text-tertiary" size={32} />
        </div>
        <h3 className="font-headline-md text-[22px] text-on-surface leading-tight">
          {card.title}
        </h3>
      </div>
      <ul className="space-y-3 text-on-surface-variant flex-grow">
        {card.items.map((item, i) => (
          <li key={i} className="flex items-start gap-3">
            <Icon
              name="chevron_right"
              className="text-tertiary/70 mt-0.5 shrink-0"
              size={20}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function MachineryClient({
  children,
}: {
  children: React.ReactNode;
}) {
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
    <>
      {/* TopNavBar */}
      <header className="bg-surface fixed top-0 w-full z-50 border-b border-outline-variant">
        <div className="max-w-container-max mx-auto px-margin-edge flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-2">
            <Icon
              name="precision_manufacturing"
              className="text-tertiary"
              size={32}
            />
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
              <Icon name={searchOpen ? "close" : "search"} size={24} />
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
              <Icon name={menuOpen ? "close" : "menu"} size={30} />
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
        {children}

        {/* No results state */}
        {isSearching && !hasResults && (
          <div className="py-section-gap px-margin-edge text-center">
            <div className="max-w-container-max mx-auto">
              <Icon
                name="search_off"
                className="text-on-surface-variant mx-auto"
                size={64}
              />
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
    </>
  );
}
