import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Orynez | Built to last. Engineered to scale.",
  description: "Orynez delivers custom software solutions and powerful SaaS products - engineered for businesses that demand excellence.",
  icons: {
    icon: "/logo-icon-red.png",
  }
};

import GlobalBackground from "../components/GlobalBackground";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        <GlobalBackground />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/vanta/dist/vanta.fog.min.js"></script>
      </body>
    </html>
  );
}
