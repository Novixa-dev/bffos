import type { Metadata } from "next";
import { homeContent } from "./content";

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

export type PageMetadataOptions = {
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
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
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
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: absoluteUrl(path),
      siteName: siteConfig.name,
      locale: siteConfig.locale,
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

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: [siteConfig.shortName, siteConfig.englishName, "BFFOS"],
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/images/icon-512.png"),
      width: 512,
      height: 512,
    },
    image: absoluteUrl(siteConfig.ogImage.url),
    description: siteConfig.description,
    foundingDate: siteConfig.foundingDate,
    areaServed: {
      "@type": "Country",
      name: "اليمن",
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
        availableLanguage: ["Arabic"],
        url: siteConfig.whatsapp,
      },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    alternateName: siteConfig.englishName,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageJsonLd({
  title,
  description,
  path,
  type = "WebPage",
}: {
  title: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    name: title,
    description,
    url: absoluteUrl(path),
    inLanguage: siteConfig.language,
    isPartOf: {
      "@id": `${siteConfig.url}/#website`,
    },
    about: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function newsArticleJsonLd(article: {
  id: string;
  title: string;
  description: string;
  date: string | null;
  organization: string;
  badge: string;
  image: { src: string; alt: string };
}) {
  const url = absoluteUrl(`/media-center/news/${article.id}`);
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.description,
    image: [absoluteUrl(article.image.src)],
    ...(article.date ? { datePublished: article.date, dateModified: article.date } : {}),
    inLanguage: siteConfig.language,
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
