export default function GuidePage() {
  const faqs = [
    { q: 'Vad är stödstrumpor och hur fungerar de?', a: 'Stödstrumpor ger graduerad kompression som är starkast vid vristen och avtar uppåt benet. Det hjälper blodet cirkulera tillbaka mot hjärtat.' },
    { q: 'Vilken kompressionsklass ska jag välja?', a: 'Klass 1 (15–20 mmHg) passar de flesta för vardagsbruk. Klass 2 (20–30 mmHg) rekommenderas vid mer uttalade besvär.' },
    { q: 'Hur vet jag vilken storlek jag ska ha?', a: 'Mät omkretsen runt den bredaste delen av vaden och jämför med vår storlekstabell.' },
    { q: 'Kan jag använda dem varje dag?', a: 'Ja, våra klass 1-modeller är gjorda för daglig användning.' },
  ];

  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <p className="text-xs uppercase tracking-widest text-clay mb-4">Guide</p>
      <h1 className="font-serif text-4xl mb-10">Allt du behöver veta om stödstrumpor</h1>

      <div className="divide-y divide-beige/60">
        {faqs.map((item) => (
          <details key={item.q} className="group py-6">
            <summary className="cursor-pointer list-none font-serif text-lg flex justify-between items-center">
              {item.q}
              <span className="ml-4 text-clay group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className="mt-4 text-charcoal/70 leading-relaxed">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}