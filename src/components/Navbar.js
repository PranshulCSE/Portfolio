"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const TABS = [
  { href: "/", label: "Home.jsx" },
  { href: "/projects", label: "Projects.jsx" },
  { href: "/certificates", label: "Certificates.jsx" },
  { href: "/skills", label: "Skills.jsx" },
  { href: "/contact", label: "Contact.jsx" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-base/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 py-4 font-mono text-sm font-semibold text-ink"
        >
          <span className="text-mint">$</span> pranshul
          <span className="animate-blink text-mint">_</span>
        </Link>

        {/* Desktop tab bar */}
        <nav className="hidden items-stretch md:flex">
          {TABS.map((tab) => {
            const active =
              tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`group relative flex items-center gap-2 border-l border-line px-4 py-4 font-mono text-xs transition-colors ${
                  active ? "bg-surface text-ink" : "text-muted hover:text-ink"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    active ? "bg-mint" : "bg-line group-hover:bg-muted"
                  }`}
                />
                {tab.label}
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-mint" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="font-mono text-xs text-muted md:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          {open ? "close()" : "menu()"}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col border-t border-line bg-surface md:hidden">
          {TABS.map((tab) => {
            const active =
              tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2 border-b border-line px-5 py-3 font-mono text-xs ${
                  active ? "text-mint" : "text-muted"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${active ? "bg-mint" : "bg-line"}`}
                />
                {tab.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
