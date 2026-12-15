import Image from "next/image";
import type { ReactNode } from "react";
import { SectionPage } from "./section-page";
import styles from "./section-page.module.css";

export function DetailPage({ title, description, parent, heading, image, imageCaption, facts = [], paragraphs = [], sections = [], links = [], note }: {
  title: string;
  description: string;
  parent: { label: string; href: string };
  heading: string;
  image?: { src: string; alt: string; position: string };
  imageCaption?: string;
  facts?: readonly { label: string; value: ReactNode }[];
  paragraphs?: readonly string[];
  sections?: readonly { title: string; text: string }[];
  links?: readonly { label: string; href: string }[];
  note?: string;
}) {
  return (
    <SectionPage title={title} parent={parent}>
      <section className={styles.content} aria-labelledby="detail-heading">
        <div className={`page-width page-width-aligned ${styles.detailLayout}`}>
          <article className={styles.detailArticle}>
            {image && (
              <figure className={styles.detailFigure}>
                <div className={styles.detailPhoto}>
                  <Image src={image.src} alt={image.alt} fill sizes="(max-width: 680px) 92vw, 68vw" style={{ objectPosition: image.position }} unoptimized />
                </div>
                {imageCaption && <figcaption>{imageCaption}</figcaption>}
              </figure>
            )}
            <div className={styles.detailBody}>
              <h2 id="detail-heading" className={styles.heading}>{heading}</h2>
              <p>{description}</p>
              {paragraphs.map((text) => <p key={text}>{text}</p>)}
              {sections.map(({ title, text }) => (
                <section className={styles.detailSubsection} key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </section>
              ))}
              {links.length > 0 && (
                <ul className={styles.detailLinks}>
                  {links.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
                </ul>
              )}
            </div>
          </article>
          {facts.length > 0 && (
            <dl className={styles.detailFacts}>
              {facts.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              {note && <div><dt>مصدر الأرقام</dt><dd className={styles.detailNote}>{note}</dd></div>}
            </dl>
          )}
        </div>
      </section>
    </SectionPage>
  );
}
