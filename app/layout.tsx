import type { Metadata } from "next";
import { Charm, IBM_Plex_Sans_Thai, Noto_Serif_Thai } from "next/font/google";
import { HeaderScroll, RevealObserver, ScrollProgress } from "./motion-client";
import { SITE } from "./site-config";
import "./globals.css";

const plex = IBM_Plex_Sans_Thai({
  variable: "--font-plex",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const serifTh = Noto_Serif_Thai({
  variable: "--font-serif-th",
  subsets: ["thai", "latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const charm = Charm({
  variable: "--font-charm",
  subsets: ["thai", "latin"],
  weight: ["700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  applicationName: `${SITE.name} | ${SITE.fullName}`,
  authors: [{ name: SITE.fullName, url: `${SITE.url}/about` }],
  creator: SITE.fullName,
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    type: "website",
    url: "/",
    locale: "th_TH",
    siteName: `${SITE.name} | ${SITE.fullName}`,
  },
  twitter: {
    card: "summary",
    title: SITE.title,
    description: SITE.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={`${plex.variable} ${serifTh.variable} ${charm.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <ScrollProgress />
        <RevealObserver />
        <HeaderScroll />
        {children}
      </body>
    </html>
  );
}
