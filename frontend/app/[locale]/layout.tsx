import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { getLocaleConfig, isLocale, LOCALES, type Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import { LocaleProvider } from "../i18n/locale-context";
import { JsonLd } from "../json-ld";
import {
  absoluteUrl,
  buildLanguageAlternates,
  organizationJsonLd,
  siteConfig,
  websiteJsonLd,
} from "../seo";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";
import "../globals.css";

const plex = localFont({
  src: [
    { path: "../fonts/plex-arabic-400.woff2", weight: "400" },
    { path: "../fonts/plex-arabic-500.woff2", weight: "500" },
    { path: "../fonts/plex-arabic-600.woff2", weight: "600" },
    { path: "../fonts/plex-arabic-700.woff2", weight: "700" },
  ],
  variable: "--font-plex-arabic",
  display: "swap",
  adjustFontFallback: false,
});

const plexLatin = localFont({
  src: [
    { path: "../fonts/plex-latin-400.woff2", weight: "400" },
    { path: "../fonts/plex-latin-500.woff2", weight: "500" },
    { path: "../fonts/plex-latin-600.woff2", weight: "600" },
    { path: "../fonts/plex-latin-700.woff2", weight: "700" },
  ],
  variable: "--font-plex-latin",
  display: "swap",
  adjustFontFallback: false,
});

const cairo = localFont({
  src: [
    { path: "../fonts/cairo-arabic.woff2", weight: "400 800" },
    { path: "../fonts/cairo-latin.woff2", weight: "400 800" },
  ],
  variable: "--font-cairo",
  display: "swap",
  adjustFontFallback: false,
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

type LayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ar";
  const dict = getDictionary(locale);
  const config = getLocaleConfig(locale);
  const alternateOgLocales = LOCALES.filter((c) => c !== locale).map(
    (c) => getLocaleConfig(c).ogLocale
  );

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: dict.brand.name,
      template: `%s | ${dict.brand.name}`,
    },
    description: dict.hero.description,
    applicationName: dict.brand.name,
    keywords: [...siteConfig.keywords],
    authors: [{ name: dict.brand.name, url: siteConfig.url }],
    creator: dict.brand.name,
    publisher: dict.brand.name,
    category: "education",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    alternates: {
      canonical: absoluteUrl(`/${locale}`),
      languages: buildLanguageAlternates("/"),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [
        { url: siteConfig.logo, type: "image/svg+xml" },
        { url: "/images/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/images/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      shortcut: [{ url: siteConfig.logo, type: "image/svg+xml" }],
      apple: [{ url: "/images/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    openGraph: {
      type: "website",
      locale: config.ogLocale,
      alternateLocale: alternateOgLocales,
      url: absoluteUrl(`/${locale}`),
      siteName: dict.brand.name,
      title: dict.brand.name,
      description: dict.hero.description,
      images: [
        {
          url: absoluteUrl(siteConfig.ogImage.url),
          width: siteConfig.ogImage.width,
          height: siteConfig.ogImage.height,
          alt: siteConfig.ogImage.alt,
          type: siteConfig.ogImage.type,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.brand.name,
      description: dict.hero.description,
      images: [
        {
          url: absoluteUrl(siteConfig.ogImage.url),
          alt: siteConfig.ogImage.alt,
        },
      ],
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();

  const locale: Locale = rawLocale;
  const config = getLocaleConfig(locale);

  return (
    <html
      lang={config.code}
      dir={config.dir}
      className={`${plex.variable} ${plexLatin.variable} ${cairo.variable}`}
    >
      <body>
        <JsonLd data={[organizationJsonLd(locale), websiteJsonLd(locale)]} />
        <LocaleProvider locale={locale}>
          <SiteHeader />
          {children}
          <SiteFooter locale={locale} />
        </LocaleProvider>
      </body>
    </html>
  );
}
