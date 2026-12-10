import Link from 'next/link';
import PlaceholderImage from './PlaceholderImage';

export default function ProductCard({ product }) {
  return (
    <Link href={`/produkter/${product.slug}`} className="group block">
      <PlaceholderImage tone={product.tone} label={product.name} className="aspect-[3/4] w-full" />
      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="font-serif text-lg">{product.name}</p>
          <p className="text-sm text-charcoal/60">{product.color}</p>
        </div>
        <p className="text-sm">{product.price} kr</p>
      </div>
    </Link>
  );
}