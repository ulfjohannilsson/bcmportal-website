'use client';

import Link from 'next/link';
import { useState } from 'react';

const links = [
  { href: '/produkter', label: 'Produkter' },
  { href: '/guide', label: 'Guide' },
  { href: '/om-oss', label: 'Om oss' },
  { href: '/kontakt', label: 'Kontakt' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-beige/60 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="font-serif text-xl tracking-[0.15em]">
          NORDIC <span className="text-clay">SOCKS</span>
        </Link>

        <nav className="hidden gap-8 text-sm uppercase tracking-widest md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-clay transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href="/produkter" className="hidden rounded-full bg-charcoal px-5 py-2 text-sm text-cream transition-colors hover:bg-clay md:block">
          Handla nu
        </Link>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Meny">
          <span className="block h-0.5 w-6 bg-charcoal mb-1"></span>
          <span className="block h-0.5 w-6 bg-charcoal mb-1"></span>
          <span className="block h-0.5 w-6 bg-charcoal"></span>
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-4 border-t border-beige/60 bg-cream px-6 py-6 text-sm uppercase tracking-widest md:hidden">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}