"use client";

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
  { label: "Contact", href: "#contact" },
];

export function Navbar({ items = DEFAULT_NAV_ITEMS }: { items?: NavItem[] }) {
  return (
    <header className="fixed left-1/2 top-4 z-40 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2">
      <nav
        aria-label="Primary"
        className="flex h-12 items-center justify-between gap-4 rounded-chip border border-accent/25 bg-surface/85 px-4 backdrop-blur-md"
      >
        <a
          href="#top"
          className="font-display text-lg tracking-tight text-accent transition-opacity hover:opacity-80"
          aria-label={profile.name}
        >
          {profile.monogram}
        </a>

        <ul className="hidden items-center gap-5 sm:flex">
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

        <a
          href="#contact"
          className="rounded-chip bg-accent px-3.5 py-1.5 font-body text-[11px] font-medium text-text transition-opacity hover:opacity-90"
        >
          Contact
        </a>
      </nav>
    </header>
  );
}
