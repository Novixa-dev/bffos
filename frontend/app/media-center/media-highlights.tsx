import Image from "next/image";
import Link from "next/link";
import { newsHref } from "../detail-links";
import { DEFAULT_LOCALE, localizePath, type Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import { Icon } from "../icons";
import { workContent } from "../work/content";
import { mediaContent } from "./content";
import { ReportFlipCard } from "./report-flip-card";
import styles from "./media-center.module.css";

export function MediaHighlights({
  standalone = false,
  locale = DEFAULT_LOCALE,
}: {
  standalone?: boolean;
  locale?: Locale;
}) {
  const { highlights, news } = mediaContent;
  const { events, reports } = highlights;
  const dict = getDictionary(locale);
  const gallery = workContent.news.items.filter((item) => highlights.gallery.items.includes(item.id));

  return (
    <div className={styles.highlights}>
      <section aria-labelledby="media-events-title" id="media-events">
        <header className={styles.highlightHeader} data-motion="reveal">
          <div className={`${styles.highlightHeading} ${styles.eventHeading}`}>
            <h3 id="media-events-title">{dict.mediaCenter.eventsTitle}</h3>
            <span className={styles.highlightTag}>{events.latest}</span>
          </div>
          <Link
            className={`${styles.highlightLink} ${styles.outlinedLink}`}
            href={standalone ? "#media-news" : localizePath(locale, events.link.href)}
          >
            {dict.mediaCenter.viewAll}
            <span className="dir-icon" aria-hidden="true"><Icon name="arrowLeft" /></span>
          </Link>
        </header>
        <div className={styles.eventGrid} data-motion="grid" data-motion-from="top">
          {events.items.map(({ id, badge }) => {
            const item = news.find((entry) => entry.id === id);
            if (!item) return null;
            const href = item.href ? localizePath(locale, item.href) : newsHref(item.id, locale);
            return (
              <article className={`${styles.card} ${styles.eventCard}`} key={id} data-hover-card>
                <div className={styles.eventRow}>
                  <span className={styles.highlightTag}>{badge}</span>
                  {item.date && (
                    <span className={styles.highlightTag}>
                      <Icon name="calendar" />
                      <time dateTime={item.date} dir="ltr">{item.date}</time>
                    </span>
                  )}
                </div>
                <h4><Link href={href}>{item.title}</Link></h4>
                <div className={styles.eventFooter}>
                  <div className={styles.eventMeta}>
                    <span><Icon name="pin" />{events.location}</span>
                    <span><Icon name="landmark" />{events.organization}</span>
                  </div>
                  <Link className={styles.highlightLink} href={href}>
                    {dict.mediaCenter.eventDetails}
                    <span className="dir-icon" aria-hidden="true"><Icon name="arrowLeft" /></span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="media-reports-title" id="media-reports">
        <header className={styles.highlightHeader} data-motion="reveal">
          <div className={styles.highlightHeading}>
            <Icon name="trend" />
            <h3 id="media-reports-title">{dict.mediaCenter.reportsTitle}</h3>
          </div>
          <Link className={styles.highlightLink} href={localizePath(locale, reports.link.href)}>
            {dict.mediaCenter.viewMore}
            <span className="dir-icon" aria-hidden="true"><Icon name="arrowLeft" /></span>
          </Link>
        </header>
        <div className={styles.highlightGrid} data-motion="grid" data-motion-from="left">
          {reports.items.map(({ id, badge, icon, extraIcon }) => {
            const project = workContent.projects.items.find((entry) => entry.id === id);
            if (!project) return null;
            const t = dict.work.projects[project.id];
            const projectTitle = t?.title ?? project.title;
            return (
              <ReportFlipCard key={id} label={`${reports.flipLabel}, ${projectTitle}`}>
                <div className={styles.reportTop}>
                  <div className={styles.reportTitle}>
                    <span className={styles.highlightIcon}><Icon name={icon} /></span>
                    <h4>{project.href ? <Link href={localizePath(locale, project.href)}>{projectTitle}</Link> : projectTitle}</h4>
                  </div>
                  <span className={styles.highlightTag}>{badge}</span>
                </div>
                <div className={styles.reportMetric}>
                  <bdi dir="ltr">{project.beneficiaryCount.toLocaleString("en-US")}</bdi>
                  <span>{t?.beneficiaryLabel ?? project.beneficiaryLabel}</span>
                </div>
                {project.progress !== null && (
                  <label className={styles.reportProgress}>
                    {dict.mediaCenter.progressLabel}
                    <progress value={project.progress} max={100} />
                  </label>
                )}
                {project.extraFact && (
                  <span className={`${styles.highlightTag} ${styles.reportExtra} ${extraIcon === "check" ? styles.positiveTag : ""}`}>
                    {extraIcon && <Icon name={extraIcon} />}
                    {project.extraFact}
                  </span>
                )}
              </ReportFlipCard>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="media-gallery-title" id="media-gallery">
        <h3 id="media-gallery-title" data-motion="reveal">{dict.mediaCenter.multimediaTitle}</h3>
        <div className={styles.highlightGrid} data-motion="grid" data-motion-from="bottom">
          {gallery.map((item) => (
            <figure className={styles.card} key={item.id} data-hover-card>
              <div className={styles.galleryPhoto}>
                <Image src={item.image.src} alt={item.image.alt} fill unoptimized style={{ objectPosition: item.image.position }} />
              </div>
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
