"use client";

import { useState } from "react";
import { profile } from "@/content/profile";

interface NavItem {
  label: string;
  href: string;
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ items = DEFAULT_NAV_ITEMS }: { items?: NavItem[] }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3 sm:px-6 md:px-10">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-12 w-full items-center justify-between gap-4 rounded-chip border border-accent/25 bg-surface/90 px-4 backdrop-blur-md sm:px-6"
      >
        <a
          href="#top"
          className="shrink-0 whitespace-nowrap font-display text-sm tracking-tight text-accent transition-opacity hover:opacity-80 sm:text-base"
        >
          {profile.name}
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-body text-xs font-medium text-muted transition-colors hover:text-text"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden shrink-0 rounded-chip bg-accent px-4 py-1.5 font-body text-[11px] font-medium text-text transition-opacity hover:opacity-90 sm:inline-flex"
          >
            Contact
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-chip border border-line text-text transition-colors hover:border-muted md:hidden"
          >
            <span className="sr-only">Menu</span>
            <span className="flex flex-col gap-1" aria-hidden="true">
              <span className="block h-0.5 w-3.5 bg-current" />
              <span className="block h-0.5 w-3.5 bg-current" />
            </span>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mt-2 rounded-card border border-accent/25 bg-surface/95 p-4 backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-3">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-btn px-2 py-1.5 font-body text-sm text-muted transition-colors hover:bg-bg hover:text-text"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
