import { notFound } from 'next/navigation';
import PlaceholderImage from '../../../components/PlaceholderImage';
import ProductGrid from '../../../components/ProductGrid';
import { products } from '../../../data/products';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default function ProductPage({ params }) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) return notFound();

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid gap-12 md:grid-cols-2">
        <PlaceholderImage tone={product.tone} label={product.name} className="aspect-[4/5] w-full" />

        <div>
          <p className="text-xs uppercase tracking-widest text-clay mb-2">{product.color}</p>
          <h1 className="font-serif text-4xl mb-4">{product.name}</h1>
          <p className="text-2xl mb-6">{product.price} kr</p>
          <p className="text-charcoal/70 mb-6">{product.description}</p>
          <p className="text-sm text-charcoal/60 mb-8">Kompression: {product.compression}</p>

          <div className="mb-6">
            <p className="text-xs uppercase tracking-widest mb-2">Storlek</p>
            <div className="flex gap-2">
              {['S', 'M', 'L', 'XL'].map((size) => (
                <button key={size} className="h-10 w-10 rounded-full border border-beige text-sm hover:border-charcoal">
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button className="w-full rounded-full bg-charcoal py-4 text-sm uppercase tracking-widest text-cream hover:bg-clay transition-colors md:w-auto md:px-10">
            Lägg i varukorg
          </button>
        </div>
      </div>

      <div className="mt-24">
        <h2 className="mb-8 font-serif text-2xl">Du kanske också gillar</h2>
        <ProductGrid products={related} />
      </div>
    </section>
  );
}