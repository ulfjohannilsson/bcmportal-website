import "./globals.css";
import Link from "next/link";
import Header from "./Header";

const CONTACT_EMAIL = "hello@bcmportal.app";

export const metadata = {
  title: "BCM Portal",
  description: "Gör BCM enkelt.",
};

function Footer() {
  return (
    <footer className="border-t border-[#e7ebf1] bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 text-sm text-[#71829c] sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} BCM Portal</span>

        <div className="flex flex-wrap gap-6">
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
