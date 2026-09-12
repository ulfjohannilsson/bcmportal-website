const steps = [
  { number: "01", title: "Analysera" },
  { number: "02", title: "Dokumentera" },
  { number: "03", title: "Bedöm risker" },
  { number: "04", title: "Planera" },
];

const benefits = [
  "Enklare än enterprise-lösningar",
  "Allt på ett ställe",
  "Byggt för mindre och medelstora företag",
];

const CONTACT_EMAIL = "hello@bcmportal.app";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#111a2e]">
      {/* Hero - asymmetric two column */}
      <section className="bg-[#fbfcfd]">
        <div className="mx-auto grid max-w-5xl gap-12 px-6 py-24 md:grid-cols-[1.2fr_1fr] md:items-center md:py-32">
          <div>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-[#111a2e] md:text-5xl">
              Gör BCM enkelt.
            </h1>

            <p className="mt-6 max-w-md text-lg leading-8 text-[#5d7192]">
              Från analys till färdig kontinuitetsplan, DORA- och
              FFFS 2014:4-anpassat.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="/kontakt"
                className="rounded-md bg-[#087fa3] px-7 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-[#076f8f]"
              >
                Boka en demo
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="rounded-md border border-[#d7dfe8] px-7 py-3.5 text-center text-sm font-semibold text-[#526987] transition hover:border-[#aebdce]"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-[#e1e7ee] bg-white p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087fa3]">
              Regelefterlevnad
            </p>
            <div className="mt-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#eef1f5] pb-4">
                <span className="text-sm text-[#33425b]">DORA</span>
                <span className="text-xs font-medium text-[#087fa3]">Uppfylld</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#eef1f5] pb-4">
                <span className="text-sm text-[#33425b]">FFFS 2014:4</span>
                <span className="text-xs font-medium text-[#087fa3]">Uppfylld</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#33425b]">GDPR</span>
                <span className="text-xs font-medium text-[#087fa3]">Uppfylld</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process - left-aligned heading, horizontal steps */}
      <section className="border-y border-[#e7ebf1]">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#087fa3]">
            Så fungerar det
          </h2>

          <div className="mt-8 grid gap-8 sm:grid-cols-4">
            {steps.map((step, i) => (
              <div key={step.number} className="relative">
                <span className="text-sm font-semibold text-[#087fa3]">
                  {step.number}
                </span>
                <p className="mt-2 text-base font-medium text-[#172239]">
                  {step.title}
                </p>
                {i < steps.length - 1 && (
                  <div className="absolute right-[-16px] top-2 hidden h-px w-8 bg-[#dce3ec] sm:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why - two column, left text right list */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-5xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">
          <h2 className="text-2xl font-semibold tracking-tight text-[#111a2e] md:text-3xl">
            BCM behöver inte vara komplicerat.
          </h2>

          <div className="space-y-4 border-l border-[#e7ebf1] pl-8">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3">
                <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#087fa3]" />
                <p className="text-[#33425b]">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - centered, this is fine as a closer */}
      <section className="border-t border-[#e7ebf1] bg-[#fbfcfd]">
        <div className="mx-auto max-w-xl px-6 py-24 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-[#111a2e] md:text-3xl">
            Redo att se BCM Portal i praktiken?
          </h2>

          <div className="mt-9">
            <a
              href="/kontakt"
              className="rounded-md bg-[#087fa3] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#076f8f]"
            >
              Boka en demo
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
