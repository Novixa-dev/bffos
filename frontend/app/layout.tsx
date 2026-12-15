import type { Metadata } from "next";
import localFont from "next/font/local";
import { homeContent } from "./content";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import "./globals.css";

const plex = localFont({
  src: [
    { path: "./fonts/plex-arabic-400.woff2", weight: "400" },
    { path: "./fonts/plex-arabic-500.woff2", weight: "500" },
    { path: "./fonts/plex-arabic-600.woff2", weight: "600" },
    { path: "./fonts/plex-arabic-700.woff2", weight: "700" },
  ],
  variable: "--font-plex-arabic",
  display: "swap",
  adjustFontFallback: false,
});

const plexLatin = localFont({
  src: [
    { path: "./fonts/plex-latin-400.woff2", weight: "400" },
    { path: "./fonts/plex-latin-500.woff2", weight: "500" },
    { path: "./fonts/plex-latin-600.woff2", weight: "600" },
    { path: "./fonts/plex-latin-700.woff2", weight: "700" },
  ],
  variable: "--font-plex-latin",
  display: "swap",
  adjustFontFallback: false,
});

const cairo = localFont({
  src: [
    { path: "./fonts/cairo-arabic.woff2", weight: "400 800" },
    { path: "./fonts/cairo-latin.woff2", weight: "400 800" },
  ],
  variable: "--font-cairo",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: homeContent.brand.lines.join(" "),
  description: homeContent.hero.description,
  icons: { icon: homeContent.brand.image.src },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className={`${plex.variable} ${plexLatin.variable} ${cairo.variable}`}>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
