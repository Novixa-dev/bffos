import { DEFAULT_LOCALE, type Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import { MediaHighlights } from "./media-highlights";
import { NewsFeed } from "./news-feed";
import styles from "./media-center.module.css";

export function MediaCenter({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const dict = getDictionary(locale).mediaCenter;

  return (
    <section className={`${styles.page} ${styles.embedded}`} id="media-center" aria-labelledby="media-center-title">
      <div className="page-width page-width-aligned">
        <header className={styles.heading} data-motion="reveal" data-motion-from="right">
          <h2 id="media-center-title">{dict.title}</h2>
          <p>{dict.description}</p>
        </header>
        <NewsFeed embedded />
        <MediaHighlights locale={locale} />
      </div>
    </section>
  );
}
