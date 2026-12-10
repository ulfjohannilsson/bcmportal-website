interface PlaceholderImageProps {
  label?: string;
  tone?: 'beige' | 'white' | 'stone';
  className?: string;
}

export default function PlaceholderImage({ label = 'Bild', tone = 'beige', className = '' }: PlaceholderImageProps) {
  const tones: Record<string, string> = {
    beige: 'from-beige to-sand',
    white: 'from-white to-sand',
    stone: 'from-stone to-beige',
  };

  return (
    <div className={`relative flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${tones[tone]} ${className}`}>
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" className="opacity-30">
        <path d="M6 2h6v9.5c0 1 .4 2 1.2 2.7l4 3.6c1 .9.4 2.5-.9 2.5H8c-1.1 0-2-.9-2-2V2z" stroke="#2C2822" strokeWidth={1.2} />
      </svg>
      <span className="absolute bottom-3 text-[11px] uppercase tracking-widest text-charcoal/40">
        {label}
      </span>
    </div>
  );
}