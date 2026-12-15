import type { Metadata } from "next";
import { SectionPage } from "../section-page";
import { mediaContent } from "./content";
import { MediaHighlights } from "./media-highlights";
import { NewsFeed } from "./news-feed";
import styles from "./media-center.module.css";

export const metadata: Metadata = {
  title: mediaContent.title,
  description: mediaContent.description,
};

export default function MediaCenterPage() {
  return (
    <SectionPage title={mediaContent.sectionTitle} description={mediaContent.description}>
      <section className={`${styles.page} ${styles.embedded}`} aria-labelledby="media-news">
        <div className="page-width page-width-aligned">
          <header className={styles.heading}>
            <h2 id="media-news">{mediaContent.newsHeading}</h2>
          </header>
          <NewsFeed embedded />
          <MediaHighlights standalone />
        </div>
      </section>
    </SectionPage>
  );
}
