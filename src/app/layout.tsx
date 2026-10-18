import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Header } from "@/components/Header";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ritualpilatesbali.com"),
  title: {
    default: "Ritual Pilates Studio — Reformer Pilates in Canggu, Bali",
    template: "%s — Ritual Pilates Studio",
  },
  description:
    "A luxury boutique Reformer Pilates studio in the heart of Canggu, Bali. Move under the stars.",
  openGraph: {
    title: "Ritual Pilates Studio",
    description: "Reformer Pilates under the stars — Canggu, Bali.",
    images: ["/images/studio.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#dbdad6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${montserrat.variable} antialiased`}>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-sm focus:text-stone"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <WhatsAppFloat />
      </body>
    </html>
  );
}
