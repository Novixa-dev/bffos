import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { newsArchiveHref } from "../../../detail-links";
import { DetailPage } from "../../../detail-page";
import { newsArchive } from "../../../home-news/content";
import { JsonLd } from "../../../json-ld";
import { breadcrumbJsonLd, buildPageMetadata, newsArticleJsonLd } from "../../../seo";

type Props = { params: Promise<{ id: string }> };

async function findArticle({ params }: Props) {
  const { id } = await params;
  const article = newsArchive.find((item) => item.id === id);
  if (!article) notFound();
  return article;
}

export function generateStaticParams() {
  return newsArchive.map(({ id }) => ({ id }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const article = await findArticle(props);
  return buildPageMetadata({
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
  const article = await findArticle(props);

  return (
    <>
      <JsonLd
        data={[
          newsArticleJsonLd(article),
          breadcrumbJsonLd([
            { name: "الرئيسية", path: "/" },
            { name: "المركز الإعلامي", path: "/media-center" },
            { name: "جميع الأخبار", path: "/media-center/news" },
            { name: article.title, path: `/media-center/news/${article.id}` },
          ]),
        ]}
      />
      <DetailPage
        title={article.title}
        description={article.description}
        heading="تفاصيل الخبر"
        image={article.image}
        imageCaption="صورة توضيحية"
        paragraphs={article.paragraphs}
        links={[{ label: "اقرأ الخبر على موقع المؤسسة", href: article.source }]}
        parent={{ label: "جميع الأخبار", href: newsArchiveHref }}
        facts={[
          { label: "التصنيف", value: article.badge },
          ...(article.date ? [{ label: "التاريخ", value: <time dateTime={article.date} dir="ltr">{article.date}</time> }] : []),
          ...(article.location ? [{ label: "المكان", value: article.location }] : []),
          { label: "الجهة", value: article.organization },
        ]}
      />
    </>
  );
}
