"use client";

import { useState } from "react";

const CONTACT_EMAIL = "hello@bcmportal.app";

export default function Kontakt() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Demo-förfrågan från ${name || "hemsidan"}`);
    const body = encodeURIComponent(
      `Namn: ${name}\nFöretag: ${company}\nE-post: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <main className="min-h-screen bg-white text-[#111a2e]">
      <section className="bg-[#fbfcfd]">
        <div className="mx-auto max-w-5xl px-6 py-24 md:py-28">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#087fa3]">
            Kontakt
          </p>
          <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-tight tracking-tight text-[#111a2e] md:text-5xl">
            Boka en demo.
          </h1>
        </div>
      </section>

      <section className="border-t border-[#e7ebf1] bg-white">
        <div className="mx-auto grid max-w-5xl gap-14 px-6 py-20 md:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="text-lg leading-8 text-[#5d7192]">
              Fyll i formuläret så hör vi av oss inom en arbetsdag.
            </p>
            <p className="mt-6 text-sm text-[#71829c]">
              Eller maila direkt på{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-[#087fa3] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#33425b]">
                Namn
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 w-full rounded-md border border-[#d7dfe8] px-4 py-2.5 text-sm text-[#111a2e] outline-none transition focus:border-[#087fa3]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#33425b]">
                Företag
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="mt-2 w-full rounded-md border border-[#d7dfe8] px-4 py-2.5 text-sm text-[#111a2e] outline-none transition focus:border-[#087fa3]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#33425b]">
                E-post
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-md border border-[#d7dfe8] px-4 py-2.5 text-sm text-[#111a2e] outline-none transition focus:border-[#087fa3]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#33425b]">
                Meddelande
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-2 w-full rounded-md border border-[#d7dfe8] px-4 py-2.5 text-sm text-[#111a2e] outline-none transition focus:border-[#087fa3]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-[#087fa3] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#076f8f]"
            >
              Skicka
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
