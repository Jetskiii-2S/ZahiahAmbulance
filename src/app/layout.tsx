import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileStickyCTA from '@/components/layout/MobileStickyCTA';
import { BUSINESS_INFO } from '@/lib/constants';

export const metadata: Metadata = {
  metadataBase: new URL('https://zahiah-ambulance.com'),
  title: {
    default: `${BUSINESS_INFO.name} | Ambulans 24 Jam Jabodetabek & Kedukaan Antar Kota`,
    template: `%s | ${BUSINESS_INFO.name}`,
  },
  description:
    'Layanan ambulans 24 jam cepat tanggap di Jabodetabek. Melayani gawat darurat medis, kontrol kesehatan / antar-jemput pasien, kedukaan / transportasi jenazah antar kota, dan standby event.',
  keywords: [
    'ambulans Jabodetabek',
    'ambulans 24 jam',
    'sewa ambulans Jabodetabek',
    'ambulans gawat darurat Jabodetabek',
    'ambulans jenazah antar kota',
    'mobil jenazah Jabodetabek',
    'antar jemput pasien hemodialisa',
    'standby ambulans event Jakarta',
    'Zahiah Ambulance',
  ],
  authors: [{ name: BUSINESS_INFO.name }],
  openGraph: {
    title: `${BUSINESS_INFO.name} - Ambulans 24 Jam Jabodetabek`,
    description:
      'Layanan ambulans darurat & transportasi pasien/jenazah 24 jam respon cepat wilayah Jabodetabek dan lintas kota.',
    url: 'https://zahiah-ambulance.com',
    siteName: BUSINESS_INFO.name,
    locale: 'id_ID',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#dc2626',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org LocalBusiness JSON-LD untuk SEO lokal Jabodetabek
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EmergencyService',
    name: BUSINESS_INFO.name,
    telephone: BUSINESS_INFO.phoneDisplay,
    url: 'https://zahiah-ambulance.com',
    openingHours: 'Mo-Su 00:00-24:00',
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: 'Jabodetabek',
      },
      {
        '@type': 'Country',
        name: 'Indonesia',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jabodetabek',
      addressRegion: 'DKI Jakarta',
      addressCountry: 'ID',
    },
    serviceType: [
      'Layanan Ambulans Gawat Darurat',
      'Antar Jemput Pasien Kontrol Medis',
      'Transportasi Jenazah / Kedukaan Antar Kota',
      'Standby Medis Event',
    ],
  };

  return (
    <html lang="id" className="scroll-smooth">
      <head>
        {/* Preconnect & Google Fonts Plus Jakarta Sans */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-slate-900 antialiased font-sans pb-20 md:pb-0">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileStickyCTA />
      </body>
    </html>
  );
}
