import type { Metadata } from 'next';
import { Urbanist, Source_Sans_3 } from 'next/font/google';
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollObserver from '../components/ScrollObserver';
import { site } from '../config/site';

/**
 * Fonts are centralised here and exposed as CSS variables consumed by the
 * design tokens in globals.css (--font-display / --font-body).
 * Urbanist = display/headings, Source Sans 3 = body.
 */
const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-urbanist',
  display: 'swap',
});

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-source-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  // OWNER TO CONFIRM: production origin (NEXT_PUBLIC_SITE_URL overrides).
  metadataBase: new URL(site.url),
  title: {
    default: 'Orynez — Business Applications, Websites & Technology Education',
    template: '%s | Orynez',
  },
  description: site.description,
  keywords: [
    'Orynez',
    'NahiQ',
    'Trivon',
    'Orynez Learn',
    'web application development Chennai',
    'ERP development',
    'SaaS products India',
    'website development',
    'digital marketing',
    'full stack training',
  ],
  authors: [{ name: 'Orynez' }],
  alternates: { canonical: '/' },
  icons: { icon: site.logoIcon },
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: 'Orynez — Built to last. Engineered to scale.',
    description: site.description,
    url: '/',
    locale: 'en_IN',
    images: [{ url: site.logoIcon, alt: 'Orynez' }],
  },
  twitter: {
    card: 'summary',
    title: 'Orynez — Built to last. Engineered to scale.',
    description: site.description,
    images: [site.logoIcon],
  },
  robots: { index: true, follow: true },
  other: {
    'business-profile-verification': 'zwlOMGzmju--PDTopM9g0U-ncOjijRIJl4ORdnHD7bs',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${urbanist.variable} ${sourceSans.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ScrollObserver />
      </body>
    </html>
  );
}
