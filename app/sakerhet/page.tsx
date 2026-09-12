const points = [
  {
    title: "DORA",
    text: "Byggt med EU:s förordning om digital operativ motståndskraft som utgångspunkt för finansiella aktörer.",
  },
  {
    title: "FFFS 2014:4",
    text: "Täcker Finansinspektionens föreskrifter om hantering av operativa risker för svenska finansföretag.",
  },
  {
    title: "GDPR",
    text: "All data hanteras i enlighet med gällande dataskyddslagstiftning, med servrar inom EU.",
  },
];

export default function Sakerhet() {
  return (
    <main className="min-h-screen bg-white text-[#111a2e]">
      <section className="bg-[#fbfcfd]">
        <div className="mx-auto max-w-5xl px-6 py-24 md:py-28">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#087fa3]">
            Säkerhet
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-[#111a2e] md:text-5xl">
            Byggt på regelefterlevnad.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#5d7192]">
            Vi tar säkerhet och regelefterlevnad på största allvar, både i
            hur plattformen är byggd och i hur er data hanteras.
          </p>
        </div>
      </section>

      <section className="border-y border-[#e7ebf1] bg-white">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <div className="grid gap-10 sm:grid-cols-3">
            {points.map((point) => (
              <div key={point.title}>
                <h3 className="text-lg font-semibold text-[#172239]">
                  {point.title}
                </h3>
                <p className="mt-3 leading-7 text-[#607595]">{point.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fbfcfd]">
        <div className="mx-auto max-w-xl px-6 py-24 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-[#111a2e] md:text-3xl">
            Frågor om säkerhet eller regelefterlevnad?
          </h2>
          <div className="mt-9">
            <a
              href="/kontakt"
              className="rounded-md bg-[#087fa3] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#076f8f]"
            >
              Kontakta oss
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
