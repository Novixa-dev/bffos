import { mediaContent } from "./content";
import { MediaHighlights } from "./media-highlights";
import { NewsFeed } from "./news-feed";
import styles from "./media-center.module.css";

export function MediaCenter() {
  return (
    <section className={`${styles.page} ${styles.embedded}`} id="media-center" aria-labelledby="media-center-title">
      <div className="page-width page-width-aligned">
        <header className={styles.heading} data-motion="reveal" data-motion-from="right">
          <h2 id="media-center-title">{mediaContent.title}</h2>
          <p>{mediaContent.description}</p>
        </header>
        <NewsFeed embedded />
        <MediaHighlights />
      </div>
    </section>
  );
}
