import "./globals.css";
import Link from "next/link";

const CONTACT_EMAIL = "hello@bcmportal.app";

export const metadata = {
  title: "BCM Portal",
  description: "Gör BCM enkelt.",
};

function Header() {
  return (
    <header className="border-b border-[#e7ebf1] bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-lg font-semibold tracking-tight text-[#111a2e]">
          BCM Portal
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-[#33425b] md:flex">
          <Link href="/funktioner" className="transition hover:text-[#087fa3]">
            Funktioner
          </Link>
          <Link href="/sakerhet" className="transition hover:text-[#087fa3]">
            Säkerhet
          </Link>
          <Link href="/om-oss" className="transition hover:text-[#087fa3]">
            Om oss
          </Link>
          <Link href="/kontakt" className="transition hover:text-[#087fa3]">
            Kontakt
          </Link>
        </nav>

        <Link
          href="/kontakt"
          className="rounded-md bg-[#087fa3] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#076f8f]"
        >
          Boka demo
        </Link>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#e7ebf1] bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 text-sm text-[#71829c] sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} BCM Portal</span>

        <div className="flex gap-6">
          <Link href="/funktioner" className="hover:text-[#087fa3]">
            Funktioner
          </Link>
          <Link href="/sakerhet" className="hover:text-[#087fa3]">
            Säkerhet
          </Link>
          <Link href="/om-oss" className="hover:text-[#087fa3]">
            Om oss
          </Link>
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#087fa3]">
            Kontakt
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv">
      <body className="bg-white text-[#111a2e] antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
