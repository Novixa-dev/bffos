import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { newsArchiveHref } from "../../../../detail-links";
import { DetailPage } from "../../../../detail-page";
import { newsArchive } from "../../../../home-news/content";
import { isLocale, LOCALES } from "../../../../i18n/config";
import { getDictionary } from "../../../../i18n/dictionaries";
import { JsonLd } from "../../../../json-ld";
import { breadcrumbJsonLd, buildPageMetadata, newsArticleJsonLd } from "../../../../seo";

type Props = { params: Promise<{ locale: string; id: string }> };

async function findArticle({ params }: Props) {
  const { locale: raw, id } = await params;
  if (!isLocale(raw)) notFound();
  const article = newsArchive.find((item) => item.id === id);
  if (!article) notFound();
  return { locale: raw, article };
}

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    newsArchive.map(({ id }) => ({ locale, id }))
  );
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { locale, article } = await findArticle(props);
  return buildPageMetadata({
    locale,
    title: article.title,
    description: article.description,
    path: `/media-center/news/${article.id}`,
    image: article.image,
    type: "article",
    publishedTime: article.date,
    section: article.badge,
  });
}

export default async function NewsDetailPage(props: Props) {
  const { locale, article } = await findArticle(props);
  const dict = getDictionary(locale);

  return (
    <>
      <JsonLd
        data={[
          newsArticleJsonLd(article, locale),
          breadcrumbJsonLd([
            { name: dict.nav.home, path: "/" },
            { name: dict.mediaCenter.sectionTitle, path: "/media-center" },
            { name: dict.detail.allNews, path: "/media-center/news" },
            { name: article.title, path: `/media-center/news/${article.id}` },
          ], locale),
        ]}
      />
      <DetailPage
        locale={locale}
        title={article.title}
        description={article.description}
        heading={dict.detail.newsHeading}
        image={article.image}
        imageCaption={dict.detail.illustrativePhoto}
        paragraphs={article.paragraphs}
        links={[{ label: dict.detail.sourceLink, href: article.source }]}
        parent={{ label: dict.detail.allNews, href: newsArchiveHref(locale) }}
        facts={[
          { label: dict.detail.category, value: article.badge },
          ...(article.date
            ? [{ label: dict.detail.date, value: <time dateTime={article.date} dir="ltr">{article.date}</time> }]
            : []),
          ...(article.location ? [{ label: dict.detail.location, value: article.location }] : []),
          { label: dict.detail.organization, value: article.organization },
        ]}
      />
    </>
  );
}
