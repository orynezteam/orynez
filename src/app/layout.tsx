import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Orynez | Built to last. Engineered to scale.',
    template: '%s | Orynez',
  },
  description:
    'Orynez delivers custom software solutions and powerful SaaS products - engineered for businesses that demand excellence.',
  icons: {
    icon: '/logo-icon.png',
  },
  other: {
    'business-profile-verification': 'zwlOMGzmju--PDTopM9g0U-ncOjijRIJl4ORdnHD7bs',
  },
};

import GlobalBackground from '../components/GlobalBackground';
import ScrollObserver from '../components/ScrollObserver';
import PageLoader from '../components/PageLoader';
import RouteTitleUpdater from '../components/RouteTitleUpdater';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <PageLoader />
        <RouteTitleUpdater />
        <GlobalBackground />
        <ScrollObserver />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/vanta/dist/vanta.fog.min.js"></script>
      </body>
    </html>
  );
}
