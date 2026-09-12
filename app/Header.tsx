"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  { href: "/funktioner", label: "Funktioner" },
  { href: "/sakerhet", label: "Säkerhet" },
  { href: "/om-oss", label: "Om oss" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-[#e7ebf1] bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-[#111a2e]"
          onClick={() => setOpen(false)}
        >
          BCM Portal
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-[#33425b] md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-[#087fa3]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/kontakt"
            className="hidden rounded-md bg-[#087fa3] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#076f8f] sm:inline-block"
          >
            Boka demo
          </Link>

          {/* Hamburger button, mobile only */}
          <button
            type="button"
            aria-label="Öppna meny"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-[#d7dfe8] text-[#33425b] md:hidden"
          >
            {open ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {open && (
        <nav className="flex flex-col gap-1 border-t border-[#e7ebf1] px-6 py-4 text-sm font-medium text-[#33425b] md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-2.5 transition hover:bg-[#fbfcfd] hover:text-[#087fa3]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/kontakt"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-md bg-[#087fa3] px-4 py-2.5 text-center text-white transition hover:bg-[#076f8f] sm:hidden"
          >
            Boka demo
          </Link>
        </nav>
      )}
    </header>
  );
}
