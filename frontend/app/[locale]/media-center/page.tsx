import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";
import { JsonLd } from "../../json-ld";
import { MediaHighlights } from "../../media-center/media-highlights";
import { NewsFeed } from "../../media-center/news-feed";
import styles from "../../media-center/media-center.module.css";
import { SectionPage } from "../../section-page";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "../../seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  return buildPageMetadata({
    locale: raw,
    title: dict.mediaCenter.sectionTitle,
    description: dict.mediaCenter.description,
    path: "/media-center",
  });
}

export default async function MediaCenterPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            title: dict.mediaCenter.sectionTitle,
            description: dict.mediaCenter.description,
            path: "/media-center",
            type: "CollectionPage",
            locale: raw,
          }),
          breadcrumbJsonLd([
            { name: dict.nav.home, path: "/" },
            { name: dict.mediaCenter.sectionTitle, path: "/media-center" },
          ], raw),
        ]}
      />
      <SectionPage title={dict.mediaCenter.sectionTitle} description={dict.mediaCenter.description} locale={raw}>
        <section className={`${styles.page} ${styles.embedded}`} aria-labelledby="media-news">
          <div className="page-width page-width-aligned">
            <header className={styles.heading}>
              <h2 id="media-news">{dict.mediaCenter.newsHeading}</h2>
            </header>
            <NewsFeed embedded />
            <MediaHighlights standalone locale={raw} />
          </div>
        </section>
      </SectionPage>
    </>
  );
}
