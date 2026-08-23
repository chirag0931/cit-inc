"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "./Icon";

const links = [
  { href: "/machinery", label: "Machinery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar({ activePage }: { activePage?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-surface border-b border-outline-variant">
      <div className="max-w-container-max mx-auto px-margin-edge flex justify-between items-center h-20">
        <Link href="/" className="flex items-center gap-2">
          <Icon name="precision_manufacturing" className="text-tertiary" size={32} />
          <span className="text-headline-md font-headline-lg font-bold text-on-surface tracking-tight">
            CIT Inc.
          </span>
        </Link>

        <nav className="hidden md:flex space-x-8 items-center">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={
                activePage === label.toLowerCase()
                  ? "font-label-caps text-label-caps text-tertiary border-b-2 border-tertiary pb-1"
                  : "font-label-caps text-label-caps text-on-surface-variant hover:text-tertiary transition-colors duration-300"
              }
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="bg-tertiary text-on-tertiary font-label-caps text-label-caps px-6 py-3 rounded hover:bg-tertiary-fixed transition-colors duration-300 hidden md:block"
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

      {menuOpen && (
        <div className="md:hidden bg-surface border-t border-outline-variant">
          <nav className="flex flex-col px-margin-edge py-4 gap-4">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={
                  activePage === label.toLowerCase()
                    ? "font-label-caps text-label-caps text-tertiary border-b border-tertiary pb-1 w-fit"
                    : "font-label-caps text-label-caps text-on-surface-variant hover:text-tertiary transition-colors duration-300"
                }
              >
                {label}
              </Link>
            ))}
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
  );
}
