export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-5xl gap-16 px-6 py-20 md:grid-cols-2">
      <div>
        <p className="text-xs uppercase tracking-widest text-clay mb-4">Kontakt</p>
        <h1 className="font-serif text-4xl mb-6">Hör av dig</h1>
        <p className="text-charcoal/70 mb-8">
          Har du frågor om storlek, leverans eller något annat? Vi svarar oftast inom 24 timmar.
        </p>
        <div className="space-y-2 text-sm text-charcoal/70">
          <p>hej@nordicsocks.com</p>
          <p>Mån–Fre 09:00–17:00 CET</p>
        </div>
      </div>

      <form className="space-y-4">
        <input type="text" placeholder="Namn" className="w-full rounded-xl border border-beige bg-white px-4 py-3 text-sm outline-none focus:border-clay" />
        <input type="email" placeholder="E-post" className="w-full rounded-xl border border-beige bg-white px-4 py-3 text-sm outline-none focus:border-clay" />
        <textarea placeholder="Ditt meddelande" rows={5} className="w-full rounded-xl border border-beige bg-white px-4 py-3 text-sm outline-none focus:border-clay" />
        <button type="submit" className="rounded-full bg-charcoal px-8 py-3 text-sm uppercase tracking-widest text-cream hover:bg-clay transition-colors">
          Skicka
        </button>
      </form>
    </section>
  );
}