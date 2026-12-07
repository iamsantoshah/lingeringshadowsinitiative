import type { Metadata } from 'next';
import { Alegreya, Kalam, DM_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AmbientSoundEngine from '@/components/creative/AmbientSoundEngine';

const alegreya = Alegreya({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-alegreya',
  display: 'swap',
});

const kalam = Kalam({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-kalam',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://lingeringshadowsinitiative.com'),
  title: 'The Lingering Shadows Initiative | Where Shadows Meet the Light',
  description:
    'Frontline constitutional human rights collective defending refugees, stateless communities, and the marginalized through courtroom litigation, live bilingual theatre, investigative journalism, and folklore art.',
  icons: {
    icon: '/logos/lsi.svg',
    shortcut: '/logos/lsi.svg',
    apple: '/logos/lsi.svg',
  },
  openGraph: {
    title: 'The Lingering Shadows Initiative',
    description:
      'Human rights litigation, storytelling, theatre, and globetrotting for the disenfranchised and stateless.',
    url: 'https://lingeringshadowsinitiative.com',
    siteName: 'The Lingering Shadows Initiative',
    images: [
      {
        url: '/logos/lsi.svg',
        width: 1200,
        height: 630,
        alt: 'The Lingering Shadows Initiative Emblem',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${alegreya.variable} ${kalam.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col font-sans bg-paper-parchment text-charcoal antialiased relative">
        {/* Subtle Handmade Cotton-Paper Grain Overlay */}
        <div className="cotton-paper-overlay" aria-hidden="true" />

        {/* Optional Gentle Ambient Audio Toggle */}
        <AmbientSoundEngine />

        {/* Minimal Literary Journal Header & Expandable Index */}
        <Navbar />

        {/* Main Journal Content */}
        <main className="flex-grow relative z-10">{children}</main>

        {/* Literary Colophon Footer */}
        <Footer />
      </body>
    </html>
  );
}
