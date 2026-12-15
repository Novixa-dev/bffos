"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { newsHref } from "../detail-links";
import { localizePath, type Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import { useLocale } from "../i18n/locale-context";
import { Icon } from "../icons";
import { mediaContent, type NewsCategory, type NewsItem } from "./content";
import styles from "./media-center.module.css";

type Category = "all" | NewsCategory;
type ArticleProps = { item: NewsItem; Heading: "h2" | "h3"; locale: Locale };

function normalizeSearch(text: string) {
  return text.normalize("NFKC")
    .replace(/[إأآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/[ـ\p{Diacritic}]/gu, "")
    .toLowerCase()
    .trim();
}

function NewsPhoto({ image, featured = false }: { image: NewsItem["image"]; featured?: boolean }) {
  return (
    <div className={featured ? styles.featuredPhoto : styles.thumbnail}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        unoptimized
        style={{ objectPosition: image.position }}
      />
    </div>
  );
}

function PublishedDate({ date }: { date: string | null }) {
  return date ? <time className={styles.date} dateTime={date} dir="ltr">{date}</time> : null;
}

function FeaturedArticle({ item, Heading, locale }: ArticleProps) {
  const dict = getDictionary(locale).mediaCenter;
  const title = item.title;
  return (
    <article className={`${styles.card} ${styles.featured}`} data-hover-card>
      <NewsPhoto image={item.image} featured />
      <div className={styles.featuredBody}>
        <Heading className={styles.articleTitle}>{title}</Heading>
        <p>{item.description}</p>
        <PublishedDate date={item.date} />
        <div className={styles.featuredMeta}>
          <span className={styles.organization}><Icon name="people" />{item.organization}</span>
          <Link className={styles.readMore} href={item.href ? localizePath(locale, item.href) : newsHref(item.id, locale)} aria-label={`${dict.detailsLabel}, ${title}`}>
            {dict.detailsLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}

function NewsCard({ item, Heading, locale }: ArticleProps) {
  const dict = getDictionary(locale).mediaCenter;
  return (
    <article className={`${styles.card} ${styles.newsCard}`} data-hover-card>
      <NewsPhoto image={item.image} />
      <div className={styles.cardBody}>
        <PublishedDate date={item.date} />
        <Heading className={styles.articleTitle}>
          <Link href={item.href ? localizePath(locale, item.href) : newsHref(item.id, locale)}>{item.title}</Link>
        </Heading>
        <ul className={styles.tags}>
          {item.categories.map((id) => (
            <li key={id}>{dict.categories[id] ?? mediaContent.categories.find((category) => category.id === id)?.label}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function NewsFeed({ embedded }: { embedded: boolean }) {
  const { locale } = useLocale();
  const dict = getDictionary(locale).mediaCenter;
  const { categories, news } = mediaContent;
  const [category, setCategory] = useState<Category>("all");
  const [query, setQuery] = useState("");
  const words = normalizeSearch(query).split(/\s+/).filter(Boolean);
  const results = news.filter((item: NewsItem) => {
    if (category !== "all" && !item.categories.includes(category)) return false;
    const searchable = normalizeSearch(`${item.title} ${item.description}`);
    return words.every((word) => searchable.includes(word));
  });
  const featured = results.find((item) => item.featured);
  const otherItems = results.filter((item) => item !== featured);
  const tabs = [
    { id: "all" as const, label: dict.allLabel },
    ...categories.map(({ id, label }) => ({ id, label: dict.categories[id] ?? label })),
  ];
  const Heading = embedded ? "h3" : "h2";

  return (
    <>
      <div className={styles.toolbar} data-motion="reveal" data-motion-from="left">
        <div className={styles.tabs} role="group" aria-label={dict.categoryLabel}>
          {tabs.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={category === id} onClick={() => setCategory(id)}>{label}</button>
          ))}
        </div>
        <div className={styles.search}>
          <label className={styles.field}>
            <Icon name="search" />
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={dict.searchLabel} aria-label={dict.searchLabel} />
          </label>
          <span className={styles.filterButton} aria-hidden="true"><Icon name="filter" /></span>
        </div>
      </div>

      <div className={styles.results} data-motion="cards" data-motion-from="bottom">
        {results.length ? (
          <>
            {featured && <FeaturedArticle item={featured} Heading={Heading} locale={locale} />}
            {otherItems.length > 0 && (
              <div className={styles.newsGrid}>
                {otherItems.map((item) => <NewsCard key={item.id} item={item} Heading={Heading} locale={locale} />)}
              </div>
            )}
          </>
        ) : <p className={styles.empty} role="status">{dict.emptyLabel}</p>}
      </div>
    </>
  );
}
