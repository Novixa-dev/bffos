import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { newsHref, projectHref, sectorHref } from "../detail-links";
import { DEFAULT_LOCALE, localizePath, type Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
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
  const content = (
    <>
      {label}
      {arrow && <span className="dir-icon" aria-hidden="true"><Icon name="arrowLeft" /></span>}
    </>
  );

  return href
    ? <Link className={className} href={href}>{content}</Link>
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

export function WorkSections({
  embedded = false,
  withPageHeading = false,
  locale = DEFAULT_LOCALE,
}: {
  embedded?: boolean;
  withPageHeading?: boolean;
  locale?: Locale;
}) {
  const { sectors, projects, news } = workContent;
  const dict = getDictionary(locale);
  const hasPageHeading = embedded || withPageHeading;
  const SectorsHeading = hasPageHeading ? "h2" : "h1";
  const SectorHeading = hasPageHeading ? "h3" : "h2";

  return (
    <div className={`${styles.page} ${hasPageHeading ? styles.embedded : ""}`} id="work">
      <div className={`${styles.container} page-width page-width-aligned`}>
        <section aria-labelledby="sectors-title">
          <header className={styles.intro} data-motion="reveal">
            <SectorsHeading id="sectors-title">{withPageHeading ? dict.work.listTitle : dict.work.title}</SectorsHeading>
            {!withPageHeading && <p>{dict.work.description}</p>}
          </header>
          <div className={styles.sectors} data-motion="grid" data-motion-from="right">
            {sectors.items.map((sector) => {
              const t = dict.work.sectors[sector.id];
              return (
                <article className={`${styles.card} ${styles.sector}`} data-tone={sector.tone} key={sector.id} data-hover-card>
                  <div className={styles.sectorIcon}><Icon name={sector.icon} /></div>
                  <SectorHeading>{t?.title ?? sector.title}</SectorHeading>
                  <p>{t?.description ?? sector.description}</p>
                  {(t?.tag ?? sector.tag) && <span className={styles.sectorTag}>{t?.tag ?? sector.tag}</span>}
                  <CardLink label={dict.work.detailsLabel} href={sector.href ? localizePath(locale, sector.href) : sectorHref(sector.id, locale)} button arrow />
                </article>
              );
            })}
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-title">
          <header className={styles.sectionHeader} data-motion="reveal" data-motion-from="right">
            <h2 id="projects-title">{dict.work.projectsTitle}</h2>
            <CardLink label={dict.work.allProjects} href={localizePath(locale, "/work#projects")} arrow />
          </header>
          <div className={styles.mediaGrid} data-motion="grid" data-motion-from="left">
            {projects.items.map((project) => {
              const t = dict.work.projects[project.id];
              const progress = project.progress === null ? null : Math.min(100, Math.max(0, project.progress));
              return (
                <article className={`${styles.card} ${styles.project}`} key={project.id} data-hover-card>
                  <CardPhoto image={project.image} badge={t?.badge ?? project.badge} gold>
                    {progress !== null && (
                      <div className={styles.progress}>
                        <span><bdi dir="ltr">{progress}%</bdi> {dict.work.progressLabel}</span>
                        <progress value={progress} max={100} aria-label={`${t?.title ?? project.title}, ${dict.work.progressLabel}`} dir="ltr" />
                      </div>
                    )}
                  </CardPhoto>
                  <div className={styles.cardBody}>
                    <h3>{t?.title ?? project.title}</h3>
                    <div className={styles.facts}>
                      <Icon name={projects.icon} />
                      <span><bdi dir="ltr">{project.beneficiaryCount.toLocaleString("en-US")}</bdi> {t?.beneficiaryLabel ?? project.beneficiaryLabel}</span>
                      {project.extraFact && <span>{t?.extraFact ?? project.extraFact}</span>}
                    </div>
                    <CardLink label={dict.work.projectDetails} href={project.href ? localizePath(locale, project.href) : projectHref(project.id, locale)} button />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {!embedded && (
          <section id="news" aria-labelledby="news-title">
            <header className={styles.sectionHeader}>
              <h2 id="news-title">{dict.work.newsTitle}</h2>
            </header>
            <div className={styles.mediaGrid}>
              {news.items.map((item) => (
                <article className={`${styles.card} ${styles.news}`} key={item.id} data-hover-card>
                  <CardPhoto image={item.image} badge={item.badge} />
                  <div className={styles.cardBody}>
                    <time dateTime={item.date.value}>{item.date.label}</time>
                    <h3>{item.title}</h3>
                    <CardLink label={dict.work.newsDetails} href={item.href ? localizePath(locale, item.href) : newsHref(item.id, locale)} arrow />
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
