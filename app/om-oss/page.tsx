export default function OmOss() {
  return (
    <main className="min-h-screen bg-white text-[#111a2e]">
      <section className="bg-[#fbfcfd]">
        <div className="mx-auto max-w-5xl px-6 py-24 md:py-28">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#087fa3]">
            Om oss
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-[#111a2e] md:text-5xl">
            Vi gör BCM tillgängligt.
          </h1>
        </div>
      </section>

      <section className="border-y border-[#e7ebf1] bg-white">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 md:grid-cols-[1fr_1.4fr]">
          <h2 className="text-2xl font-semibold tracking-tight text-[#111a2e]">
            Varför vi finns
          </h2>
          <div className="space-y-6 leading-7 text-[#5d7192]">
            <p>
              BCM Portal föddes ur en enkel observation: kontinuitetsarbete
              behandlas ofta som något komplicerat, förbehållet stora
              organisationer med egna riskavdelningar. Vi tycker
              annorlunda. Alla verksamheter, oavsett storlek, förtjänar ett
              strukturerat och begripligt sätt att arbeta med kontinuitet.
            </p>
            <p>
              Därför bygger vi en plattform som tar bort komplexiteten från
              traditionella enterprise-lösningar, utan att kompromissa med
              vad som faktiskt krävs för att uppfylla regelverk som DORA
              och FFFS 2014:4.
            </p>
            <p>
              Vår ambition är enkel: att göra det lika naturligt att hålla
              kontinuitetsplanen uppdaterad som vilket annat verktyg som
              helst i den dagliga verksamheten.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#fbfcfd]">
        <div className="mx-auto max-w-xl px-6 py-24 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-[#111a2e] md:text-3xl">
            Vill du veta mer om oss?
          </h2>
          <div className="mt-9">
            <a
              href="/kontakt"
              className="rounded-md bg-[#087fa3] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#076f8f]"
            >
              Hör av dig
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
