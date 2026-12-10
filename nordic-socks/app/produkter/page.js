'use client';

import { useState } from 'react';
import ProductGrid from '../../components/ProductGrid';
import { products } from '../../data/products';

const filters = ['Alla', 'Vit', 'Beige', 'Sand'];

export default function ProductsPage() {
  const [active, setActive] = useState('Alla');
  const filtered = active === 'Alla' ? products : products.filter((p) => p.color === active);

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="font-serif text-4xl mb-4">Alla stödstrumpor</h1>
      <p className="max-w-xl text-charcoal/70 mb-10">
        Från vardagligt stöd till kraftfull kompression – hitta din favorit i vår nordiska färgpalett.
      </p>

      <div className="mb-10 flex gap-3">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`rounded-full border px-5 py-2 text-sm uppercase tracking-wide transition-colors ${
              active === f ? 'border-charcoal bg-charcoal text-cream' : 'border-beige text-charcoal/70 hover:border-charcoal'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <ProductGrid products={filtered} />
    </section>
  );
}