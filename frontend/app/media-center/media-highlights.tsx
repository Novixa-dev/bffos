import Image from "next/image";
import { newsHref } from "../detail-links";
import { Icon } from "../icons";
import { workContent } from "../work/content";
import { mediaContent } from "./content";
import { ReportFlipCard } from "./report-flip-card";
import styles from "./media-center.module.css";

export function MediaHighlights({ standalone = false }: { standalone?: boolean }) {
  const { highlights, news } = mediaContent;
  const { events, reports } = highlights;
  const gallery = workContent.news.items.filter((item) => highlights.gallery.items.includes(item.id));

  return (
    <div className={styles.highlights}>
      <section aria-labelledby="media-events-title" id="media-events">
        <header className={styles.highlightHeader} data-motion="reveal">
          <div className={`${styles.highlightHeading} ${styles.eventHeading}`}>
            <h3 id="media-events-title">{events.title}</h3>
            <span className={styles.highlightTag}>{events.latest}</span>
          </div>
          <a className={`${styles.highlightLink} ${styles.outlinedLink}`} href={standalone ? "#media-news" : events.link.href}>
            {events.link.label}<Icon name="arrowLeft" />
          </a>
        </header>
        <div className={styles.eventGrid} data-motion="grid" data-motion-from="top">
          {events.items.map(({ id, badge }) => {
            const item = news.find((entry) => entry.id === id);
            if (!item) return null;
            return (
              <article className={`${styles.card} ${styles.eventCard}`} key={id} data-hover-card>
                <div className={styles.eventRow}>
                  <span className={styles.highlightTag}>{badge}</span>
                  {item.date && <span className={styles.highlightTag}>
                    <Icon name="calendar" />
                    <time dateTime={item.date} dir="ltr">{item.date}</time>
                  </span>}
                </div>
                <h4><a href={item.href || newsHref(item.id)}>{item.title}</a></h4>
                <div className={styles.eventFooter}>
                  <div className={styles.eventMeta}>
                    <span><Icon name="pin" />{events.location}</span>
                    <span><Icon name="landmark" />{events.organization}</span>
                  </div>
                  <a className={styles.highlightLink} href={item.href || newsHref(item.id)}>
                    {events.detailsLabel}<Icon name="arrowLeft" />
                  </a>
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
            <h3 id="media-reports-title">{reports.title}</h3>
          </div>
          <a className={styles.highlightLink} href={reports.link.href}>{reports.link.label}<Icon name="arrowLeft" /></a>
        </header>
        <div className={styles.highlightGrid} data-motion="grid" data-motion-from="left">
          {reports.items.map(({ id, badge, icon, extraIcon }) => {
            const project = workContent.projects.items.find((entry) => entry.id === id);
            if (!project) return null;
            return (
              <ReportFlipCard key={id} label={`${reports.flipLabel}، ${project.title}`}>
                <div className={styles.reportTop}>
                  <div className={styles.reportTitle}>
                    <span className={styles.highlightIcon}><Icon name={icon} /></span>
                    <h4>{project.href ? <a href={project.href}>{project.title}</a> : project.title}</h4>
                  </div>
                  <span className={styles.highlightTag}>{badge}</span>
                </div>
                <div className={styles.reportMetric}>
                  <bdi dir="ltr">{project.beneficiaryCount.toLocaleString("en-US")}</bdi>
                  <span>{project.beneficiaryLabel}</span>
                </div>
                {project.progress !== null && (
                  <label className={styles.reportProgress}>
                    {reports.progressLabel}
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
        <h3 id="media-gallery-title" data-motion="reveal">{highlights.gallery.title}</h3>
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
