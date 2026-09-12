export default function Funktioner() {
  return (
    <main className="min-h-screen bg-white text-[#111a2e]">
      {/* Left-aligned intro */}
      <section className="bg-[#fbfcfd]">
        <div className="mx-auto max-w-5xl px-6 py-24 md:py-28">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#087fa3]">
            Funktioner
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-[#111a2e] md:text-5xl">
            Från start till mål, oavsett bransch.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#5d7192]">
            BCM Portal leder er genom hela kontinuitetsarbetet, från första
            analys till en färdig, förankrad plan.
          </p>
        </div>
      </section>

      {/* Two column: heading left, text right */}
      <section className="border-y border-[#e7ebf1] bg-white">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 md:grid-cols-[1fr_1.4fr]">
          <h2 className="text-2xl font-semibold tracking-tight text-[#111a2e]">
            En plattform, hela vägen
          </h2>
          <p className="leading-7 text-[#5d7192]">
            Istället för lösa dokument i Excel och Word samlar BCM Portal
            hela arbetet, analys, dokumentation, riskbedömning och plan, i
            ett och samma gränssnitt. Ni behöver aldrig undra var senaste
            versionen finns eller vad som redan är klart.
          </p>
        </div>
      </section>

      {/* Two column reversed: text left, heading right */}
      <section className="bg-[#fbfcfd]">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 md:grid-cols-[1.4fr_1fr]">
          <p className="leading-7 text-[#5d7192] md:order-1">
            Verkar ni inom finanssektorn ställer regelverk som DORA och
            FFFS 2014:4 särskilda krav på kontinuitetsarbetet. BCM Portal är
            byggt för att täcka dessa krav rakt av, samtidigt som
            plattformen fungerar lika väl för verksamheter som styrs av
            andra branschkrav eller enbart god praxis.
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-[#111a2e] md:order-2">
            Anpassat efter era krav
          </h2>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#e7ebf1] bg-white">
        <div className="mx-auto max-w-xl px-6 py-24 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-[#111a2e] md:text-3xl">
            Vill du veta hur det passar er verksamhet?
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
