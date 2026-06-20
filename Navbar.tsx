"use client";

import { useState } from "react";
import { SITE } from "@/lib/site-data";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#countries", label: "Countries" },
  { href: "#services", label: "Services" },
  { href: "#premium", label: "Premium" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 z-40 w-full border-b border-white/5 bg-navy-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="font-display text-lg font-semibold text-white">
          The Overseas <span className="text-gold-400">Visa</span>
        </a>
        <div className="hidden gap-7 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="focus-ring text-sm font-medium text-navy-100/80 transition hover:text-gold-300"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href={`tel:${SITE.phone}`}
          className="focus-ring hidden rounded-full bg-gold-400 px-5 py-2 text-sm font-semibold text-navy-950 hover:bg-gold-300 lg:inline-block"
        >
          {SITE.phoneDisplay}
        </a>
        <button
          className="focus-ring text-white lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
          </svg>
        </button>
      </nav>
      {open && (
        <div className="border-t border-white/5 bg-navy-950 px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-navy-100/80"
              >
                {l.label}
              </a>
            ))}
            <a href={`tel:${SITE.phone}`} className="text-sm font-semibold text-gold-300">
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
