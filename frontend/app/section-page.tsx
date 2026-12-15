import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { homeContent } from "./content";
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

export function SectionPage({ title, description, image, parent, children }: Omit<PageHeading, "description"> & {
  description?: string;
  parent?: { label: string; href: string };
  children: ReactNode;
}) {
  return (
    <main>
      <header className={`${styles.hero} ${parent ? styles.detailHero : ""}`}>
        <div className={`page-width page-width-aligned ${styles.heroInner} ${image ? styles.withImage : ""}`}>
          <div>
            <nav className={styles.trail} aria-label="مسار الصفحة">
              <Link href="/">{homeContent.navigation[0].label}</Link>
              <Icon name="chevronLeft" />
              {parent && <><Link href={parent.href}>{parent.label}</Link><Icon name="chevronLeft" /></>}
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

export function InformationPage({ content }: { content: SectionContent }) {
  const { title, description, image, heading, cards, related } = content;

  return (
    <SectionPage title={title} description={description} image={image}>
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
                  <a className={styles.cardLink} href={action.href}>
                    {action.label}<Icon name="arrowLeft" />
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
              <Link className={styles.button} href={related.href}>{related.label}<Icon name="arrowLeft" /></Link>
            </div>
          )}
        </div>
      </section>
    </SectionPage>
  );
}
