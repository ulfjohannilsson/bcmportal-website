import Link from 'next/link';
import PlaceholderImage from '../components/PlaceholderImage';
import ProductGrid from '../components/ProductGrid';
import { products } from '../data/products';

export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:py-32">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-clay">Skandinavisk design</p>
          <h1 className="font-serif text-4xl leading-tight md:text-6xl">
            Stödstrumpor som förtjänar att synas.
          </h1>
          <p className="mt-6 max-w-md text-charcoal/70">
            Nordic Socks kombinerar medicinsk kompression med ren, minimalistisk stil.
          </p>
          <Link href="/produkter" className="mt-8 inline-block rounded-full bg-charcoal px-8 py-3 text-sm uppercase tracking-widest text-cream hover:bg-clay transition-colors">
            Utforska kollektionen
          </Link>
        </div>
        <PlaceholderImage tone="beige" label="Hero-bild" className="aspect-[4/5] w-full" />
      </section>

      <section className="border-y border-beige/60 bg-sand/30">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
          {[
            { title: 'Medicinskt stöd', text: 'Graduerad kompression godkänd för daglig användning.' },
            { title: 'Nordisk design', text: 'Färger inspirerade av skandinavisk minimalism.' },
            { title: 'För hela världen', text: 'Fri frakt och storlekar för alla, oavsett var du bor.' },
          ].map((item) => (
            <div key={item.title}>
              <p className="font-serif text-xl mb-2">{item.title}</p>
              <p className="text-sm text-charcoal/70">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="font-serif text-3xl">Utvalda favoriter</h2>
          <Link href="/produkter" className="text-sm uppercase tracking-widest hover:text-clay">Se alla →</Link>
        </div>
        <ProductGrid products={products.slice(0, 4)} />
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <h2 className="mb-10 font-serif text-3xl">Från vårt flöde</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <PlaceholderImage tone="white" label="Look 1" className="aspect-square" />
          <PlaceholderImage tone="beige" label="Look 2" className="aspect-square md:mt-8" />
          <PlaceholderImage tone="stone" label="Look 3" className="aspect-square" />
          <PlaceholderImage tone="beige" label="Look 4" className="aspect-square md:mt-8" />
        </div>
      </section>
    </>
  );
}