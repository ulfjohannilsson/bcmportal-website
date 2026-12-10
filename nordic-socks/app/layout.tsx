import type { Metadata } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  weight: ['400', '500', '600'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'Nordic Socks – Stödstrumpor med stil',
  description: 'Skandinaviskt designade stödstrumpor för hela världen.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv">
      <body className={`${fraunces.variable} ${inter.variable} font-sans bg-cream text-charcoal`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}