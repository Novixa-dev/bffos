import type { Metadata } from "next";
import { homeContent } from "./content";
import {
  DEFAULT_LOCALE,
  getLocaleConfig,
  LOCALES,
  localizePath,
  type Locale,
} from "./i18n/config";
import { getDictionary } from "./i18n/dictionaries";

const DEFAULT_SITE_URL = "https://bffos.novixa.dev";

export const siteConfig = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, ""),
  name: homeContent.brand.lines.join(" "),
  shortName: "الصندوق الخيري للطلاب المتفوقين",
  englishName: homeContent.brand.english,
  description: homeContent.hero.description,
  locale: "ar_YE",
  language: "ar",
  themeColor: "#0a4e5e",
  backgroundColor: "#f8fafb",
  foundingDate: "1989",
  logo: "/images/fund-mark.svg",
  ogImage: {
    url: "/images/og-default.png",
    width: 1200,
    height: 630,
    alt: "مؤسسة الصندوق الخيري للطلاب المتفوقين — نستثمر في طموح المتفوقين لنصنع قادة الغد",
    type: "image/png",
  },
  keywords: [
    "مؤسسة الصندوق الخيري للطلاب المتفوقين",
    "الصندوق الخيري للطلاب المتفوقين",
    "دعم الطلاب المتفوقين",
    "المنح الدراسية في اليمن",
    "منح التعليم الجامعي",
    "منح الماجستير والدكتوراه",
    "رعاية الموهوبين",
    "سكن الطالبات",
    "العمل الخيري التعليمي",
    "حضرموت",
    "المكلا",
    "سيئون",
    "عدن",
    "المهرة",
    "BFFOS",
    "Charitable Fund for Outstanding Students",
    "Yemen scholarships",
    "Hadramout scholarships",
  ],
  sameAs: ["https://bffos.org", "https://t.me/bffos1989"],
  whatsapp: "https://wa.me/967736574020",
  address: {
    streetAddress: "حي الضيافة، فوة، بالقرب من مصلحة الهجرة والجوازات",
    addressLocality: "المكلا",
    addressRegion: "حضرموت",
    addressCountry: "YE",
  },
} as const;

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalized}`;
}

export function buildLanguageAlternates(path = "/"): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const code of LOCALES) {
    languages[code] = absoluteUrl(localizePath(code, path));
  }
  languages["x-default"] = absoluteUrl(localizePath(DEFAULT_LOCALE, path));
  return languages;
}

export type PageMetadataOptions = {
  locale?: Locale;
  title: string;
  description: string;
  path: string;
  image?: {
    src: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  type?: "website" | "article";
  publishedTime?: string | null;
  section?: string;
  keywords?: string[];
  absoluteTitle?: boolean;
};

export function buildPageMetadata({
  locale = DEFAULT_LOCALE,
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
  section,
  keywords,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const dict = getDictionary(locale);
  const localeConfig = getLocaleConfig(locale);
  const alternateOgLocales = LOCALES.filter((c) => c !== locale).map(
    (c) => getLocaleConfig(c).ogLocale
  );
  const localizedPath = localizePath(locale, path);
  const fullTitle = absoluteTitle ? title : `${title} | ${dict.brand.name}`;
  const ogImages = image
    ? [
        {
          url: absoluteUrl(image.src),
          width: image.width ?? 1200,
          height: image.height ?? 630,
          alt: image.alt || title,
        },
        {
          url: absoluteUrl(siteConfig.ogImage.url),
          width: siteConfig.ogImage.width,
          height: siteConfig.ogImage.height,
          alt: siteConfig.ogImage.alt,
          type: siteConfig.ogImage.type,
        },
      ]
    : [
        {
          url: absoluteUrl(siteConfig.ogImage.url),
          width: siteConfig.ogImage.width,
          height: siteConfig.ogImage.height,
          alt: siteConfig.ogImage.alt,
          type: siteConfig.ogImage.type,
        },
      ];

  const twitterImage = image ? absoluteUrl(image.src) : absoluteUrl(siteConfig.ogImage.url);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords?.length ? { keywords: [...siteConfig.keywords, ...keywords] } : {}),
    alternates: {
      canonical: absoluteUrl(localizedPath),
      languages: buildLanguageAlternates(path),
    },
    openGraph: {
      title: fullTitle,
      description,
      url: absoluteUrl(localizedPath),
      siteName: dict.brand.name,
      locale: localeConfig.ogLocale,
      alternateLocale: alternateOgLocales,
      type,
      images: ogImages,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && section ? { section } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [
        {
          url: twitterImage,
          alt: image?.alt || fullTitle,
        },
      ],
    },
  };
}

export function organizationJsonLd(locale: Locale = DEFAULT_LOCALE) {
  const dict = getDictionary(locale);
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    "@id": `${siteConfig.url}/#organization`,
    name: dict.brand.name,
    alternateName: [siteConfig.name, siteConfig.englishName, "BFFOS"],
    url: absoluteUrl(localizePath(locale, "/")),
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/images/icon-512.png"),
      width: 512,
      height: 512,
    },
    image: absoluteUrl(siteConfig.ogImage.url),
    description: dict.hero.description,
    foundingDate: siteConfig.foundingDate,
    areaServed: {
      "@type": "Country",
      name: locale === "ar" ? "اليمن" : "Yemen",
    },
    address: {
      "@type": "PostalAddress",
      ...siteConfig.address,
    },
    sameAs: [...siteConfig.sameAs],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        availableLanguage: ["Arabic", "English", "French", "Turkish", "Indonesian", "Urdu"],
        url: siteConfig.whatsapp,
      },
    ],
  };
}

export function websiteJsonLd(locale: Locale = DEFAULT_LOCALE) {
  const dict = getDictionary(locale);
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: dict.brand.name,
    alternateName: siteConfig.englishName,
    url: absoluteUrl(localizePath(locale, "/")),
    description: dict.hero.description,
    inLanguage: locale,
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export function breadcrumbJsonLd(items: BreadcrumbItem[], locale: Locale = DEFAULT_LOCALE) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(localizePath(locale, item.path)),
    })),
  };
}

export function webPageJsonLd({
  title,
  description,
  path,
  type = "WebPage",
  locale = DEFAULT_LOCALE,
}: {
  title: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  locale?: Locale;
}) {
  const url = absoluteUrl(localizePath(locale, path));
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    name: title,
    description,
    url,
    inLanguage: locale,
    isPartOf: {
      "@id": `${siteConfig.url}/#website`,
    },
    about: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function newsArticleJsonLd(
  article: {
    id: string;
    title: string;
    description: string;
    date: string | null;
    organization: string;
    badge: string;
    image: { src: string; alt: string };
  },
  locale: Locale = DEFAULT_LOCALE
) {
  const url = absoluteUrl(localizePath(locale, `/media-center/news/${article.id}`));
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.description,
    image: [absoluteUrl(article.image.src)],
    ...(article.date ? { datePublished: article.date, dateModified: article.date } : {}),
    inLanguage: locale,
    articleSection: article.badge,
    author: {
      "@type": "Organization",
      name: article.organization || siteConfig.name,
    },
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };
}
