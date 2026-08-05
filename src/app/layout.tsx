import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ATELIER VALLON | Architecture & Interior Design Studio',
  description: 'Understated luxury architecture and interior design for high-end residential homes, penthouses, villas, and commercial building developments.',
  keywords: [
    'Interior Design Studio',
    'Residential Interior Architecture',
    'Commercial Building Interiors',
    'Luxury Home Design',
    'Architectural Space Planning',
    '3D Interior Visualization',
    'Atelier Vallon'
  ],
  authors: [{ name: 'Atelier Vallon Architecture & Interiors' }],
  openGraph: {
    title: 'ATELIER VALLON | Architecture & Interior Design Studio',
    description: 'Transforming residential homes and commercial buildings into timeless architectural spaces.',
    url: 'https://ateliervallon.com',
    siteName: 'ATELIER VALLON',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-alabaster-200 text-charcoal-800 antialiased selection:bg-gold-400 selection:text-charcoal-900">
        {children}
      </body>
    </html>
  );
}
