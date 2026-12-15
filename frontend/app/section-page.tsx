import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { DEFAULT_LOCALE, localizePath, type Locale } from "./i18n/config";
import { getDictionary } from "./i18n/dictionaries";
import { Icon } from "./icons";
import styles from "./section-page.module.css";

type PageHeading = {
  title: string;
  description: string;
  image?: { src: string; alt: string; position: string };
};

export type SectionContent = PageHeading & {
  heading: string;
  cards: readonly {
    title: string;
    description: string;
    icon: ComponentProps<typeof Icon>["name"];
    action?: { label: string; href: string };
  }[];
  related?: { title: string; description: string; label: string; href: string };
};

export function SectionPage({ title, description, image, parent, locale = DEFAULT_LOCALE, children }: Omit<PageHeading, "description"> & {
  description?: string;
  parent?: { label: string; href: string };
  locale?: Locale;
  children: ReactNode;
}) {
  const dict = getDictionary(locale);

  return (
    <main>
      <header className={`${styles.hero} ${parent ? styles.detailHero : ""}`}>
        <div className={`page-width page-width-aligned ${styles.heroInner} ${image ? styles.withImage : ""}`}>
          <div>
            <nav className={styles.trail} aria-label={dict.detail.breadcrumbLabel}>
              <Link href={localizePath(locale, "/")}>{dict.nav.home}</Link>
              <span className="dir-icon" aria-hidden="true"><Icon name="chevronLeft" /></span>
              {parent && (
                <>
                  <Link href={localizePath(locale, parent.href)}>{parent.label}</Link>
                  <span className="dir-icon" aria-hidden="true"><Icon name="chevronLeft" /></span>
                </>
              )}
              <span aria-current="page">{title}</span>
            </nav>
            <h1>{title}</h1>
            {description && <p>{description}</p>}
          </div>
          {image && (
            <div className={styles.heroPhoto}>
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 670px) 90vw, 330px" style={{ objectPosition: image.position }} unoptimized />
            </div>
          )}
        </div>
      </header>
      {children}
    </main>
  );
}

export function InformationPage({ content, locale = DEFAULT_LOCALE }: { content: SectionContent; locale?: Locale }) {
  const { title, description, image, heading, cards, related } = content;

  return (
    <SectionPage title={title} description={description} image={image} locale={locale}>
      <section className={styles.content} aria-labelledby="section-heading">
        <div className="page-width page-width-aligned">
          <h2 id="section-heading" className={styles.heading}>{heading}</h2>
          <div className={styles.grid}>
            {cards.map(({ title, description, icon, action }) => (
              <article className={styles.card} key={title} data-hover-card>
                <span className={styles.icon}><Icon name={icon} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
                {action && (
                  <a className={styles.cardLink} href={localizePath(locale, action.href)}>
                    {action.label}
                    <span className="dir-icon" aria-hidden="true"><Icon name="arrowLeft" /></span>
                  </a>
                )}
              </article>
            ))}
          </div>
          {related && (
            <div className={styles.related}>
              <div>
                <h2>{related.title}</h2>
                <p>{related.description}</p>
              </div>
              <Link className={styles.button} href={localizePath(locale, related.href)}>
                {related.label}
                <span className="dir-icon" aria-hidden="true"><Icon name="arrowLeft" /></span>
              </Link>
            </div>
          )}
        </div>
      </section>
    </SectionPage>
  );
}
