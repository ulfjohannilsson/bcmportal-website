import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-beige/60 bg-sand/40">
      <div className="mx-auto max-w-6xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div>
          <p className="font-serif text-lg tracking-[0.15em] mb-3">NORDIC SOCKS</p>
          <p className="text-sm text-charcoal/70 leading-relaxed">
            Skandinavisk design möter medicinsk komfort. Stödstrumpor gjorda för att synas.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-charcoal/50 mb-4">Handla</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/produkter">Alla produkter</Link></li>
            <li><Link href="/guide">Storleksguide</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-charcoal/50 mb-4">Företaget</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/om-oss">Om oss</Link></li>
            <li><Link href="/kontakt">Kontakt</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-charcoal/50 mb-4">Nyhetsbrev</p>
          <form className="flex flex-col gap-2">
            <input type="email" placeholder="Din e-postadress" className="rounded-full border border-beige bg-white px-4 py-2 text-sm outline-none focus:border-clay" />
            <button type="submit" className="rounded-full bg-charcoal px-4 py-2 text-sm text-cream hover:bg-clay transition-colors">
              Prenumerera
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-beige/60 py-6 text-center text-xs text-charcoal/50">
        © {new Date().getFullYear()} Nordic Socks. Alla rättigheter förbehållna.
      </div>
    </footer>
  );
}