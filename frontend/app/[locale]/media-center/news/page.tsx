import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeNews } from "../../../home-news/home-news";
import { isLocale } from "../../../i18n/config";
import { getDictionary } from "../../../i18n/dictionaries";
import { JsonLd } from "../../../json-ld";
import { SectionPage } from "../../../section-page";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "../../../seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  return buildPageMetadata({
    locale: raw,
    title: dict.detail.newsArchiveTitle,
    description: dict.detail.newsArchiveDescription,
    path: "/media-center/news",
  });
}

export default async function NewsArchivePage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            title: dict.detail.newsArchiveTitle,
            description: dict.detail.newsArchiveDescription,
            path: "/media-center/news",
            type: "CollectionPage",
            locale: raw,
          }),
          breadcrumbJsonLd([
            { name: dict.nav.home, path: "/" },
            { name: dict.mediaCenter.sectionTitle, path: "/media-center" },
            { name: dict.detail.newsArchiveTitle, path: "/media-center/news" },
          ], raw),
        ]}
      />
      <SectionPage
        title={dict.detail.newsArchiveTitle}
        description={dict.detail.newsArchiveDescription}
        locale={raw}
      >
        <HomeNews archive />
      </SectionPage>
    </>
  );
}
