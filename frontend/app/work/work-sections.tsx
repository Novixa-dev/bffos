import Image from "next/image";
import type { ReactNode } from "react";
import { newsHref, projectHref, sectorHref } from "../detail-links";
import { Icon } from "../icons";
import { workContent } from "./content";
import styles from "./work.module.css";

function Badge({ children, gold = false }: { children: ReactNode; gold?: boolean }) {
  return <span className={`${styles.badge} ${gold ? styles.goldBadge : ""}`}>{children}</span>;
}

function CardLink({ label, href, button = false, arrow = false }: {
  label: string;
  href: string;
  button?: boolean;
  arrow?: boolean;
}) {
  const className = button ? styles.button : styles.link;
  const content = <>{label}{arrow && <Icon name="arrowLeft" />}</>;

  return href
    ? <a className={className} href={href}>{content}</a>
    : <button className={className} type="button" disabled>{content}</button>;
}

function CardPhoto({ image, badge, gold = false, children }: {
  image: { src: string; alt: string; position: string };
  badge: string;
  gold?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={styles.photo}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        unoptimized
        style={{ objectPosition: image.position }}
      />
      <div className={styles.photoBadge}><Badge gold={gold}>{badge}</Badge></div>
      {children}
    </div>
  );
}

export function WorkSections({ embedded = false, withPageHeading = false }: { embedded?: boolean; withPageHeading?: boolean }) {
  const { sectors, projects, news } = workContent;
  const hasPageHeading = embedded || withPageHeading;
  const SectorsHeading = hasPageHeading ? "h2" : "h1";
  const SectorHeading = hasPageHeading ? "h3" : "h2";

  return (
    <div className={`${styles.page} ${hasPageHeading ? styles.embedded : ""}`} id="work">
      <div className={`${styles.container} page-width page-width-aligned`}>
        <section aria-labelledby="sectors-title">
          <header className={styles.intro} data-motion="reveal">
            <SectorsHeading id="sectors-title">{withPageHeading ? sectors.listTitle : sectors.title}</SectorsHeading>
            {!withPageHeading && <p>{sectors.description}</p>}
          </header>
          <div className={styles.sectors} data-motion="grid" data-motion-from="right">
            {sectors.items.map((sector) => (
              <article className={`${styles.card} ${styles.sector}`} data-tone={sector.tone} key={sector.id} data-hover-card>
                <div className={styles.sectorIcon}><Icon name={sector.icon} /></div>
                <SectorHeading>{sector.title}</SectorHeading>
                <p>{sector.description}</p>
                {sector.tag && <span className={styles.sectorTag}>{sector.tag}</span>}
                <CardLink label={sectors.detailsLabel} href={sector.href || sectorHref(sector.id)} button arrow />
              </article>
            ))}
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-title">
          <header className={styles.sectionHeader} data-motion="reveal" data-motion-from="right">
            <h2 id="projects-title">{projects.title}</h2>
            <CardLink {...projects.all} arrow />
          </header>
          <div className={styles.mediaGrid} data-motion="grid" data-motion-from="left">
            {projects.items.map((project) => {
              const progress = project.progress === null ? null : Math.min(100, Math.max(0, project.progress));
              return (
                <article className={`${styles.card} ${styles.project}`} key={project.id} data-hover-card>
                  <CardPhoto image={project.image} badge={project.badge} gold>
                    {progress !== null && (
                      <div className={styles.progress}>
                        <span><bdi dir="ltr">{progress}%</bdi> {projects.progressLabel}</span>
                        <progress value={progress} max={100} aria-label={`${project.title}، ${projects.progressLabel}`} dir="ltr" />
                      </div>
                    )}
                  </CardPhoto>
                  <div className={styles.cardBody}>
                    <h3>{project.title}</h3>
                    <div className={styles.facts}>
                      <Icon name={projects.icon} />
                      <span><bdi dir="ltr">{project.beneficiaryCount.toLocaleString("en-US")}</bdi> {project.beneficiaryLabel}</span>
                      {project.extraFact && <span>{project.extraFact}</span>}
                    </div>
                    <CardLink label={projects.detailsLabel} href={project.href || projectHref(project.id)} button />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {!embedded && <section id="news" aria-labelledby="news-title">
          <header className={styles.sectionHeader}>
            <h2 id="news-title">{news.title}</h2>
          </header>
          <div className={styles.mediaGrid}>
            {news.items.map((item) => (
              <article className={`${styles.card} ${styles.news}`} key={item.id} data-hover-card>
                <CardPhoto image={item.image} badge={item.badge} />
                <div className={styles.cardBody}>
                  <time dateTime={item.date.value}>{item.date.label}</time>
                  <h3>{item.title}</h3>
                  <CardLink label={news.detailsLabel} href={item.href || newsHref(item.id)} arrow />
                </div>
              </article>
            ))}
          </div>
        </section>}
      </div>
    </div>
  );
}
