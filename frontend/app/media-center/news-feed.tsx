"use client";

import Image from "next/image";
import { useState } from "react";
import { newsHref } from "../detail-links";
import { Icon } from "../icons";
import { mediaContent, type NewsCategory, type NewsItem } from "./content";
import styles from "./media-center.module.css";

type Category = "all" | NewsCategory;
type ArticleProps = { item: NewsItem; Heading: "h2" | "h3" };

function normalizeArabic(text: string) {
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

function FeaturedArticle({ item, Heading }: ArticleProps) {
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
          <a className={styles.readMore} href={item.href || newsHref(item.id)} aria-label={`${mediaContent.detailsLabel}، ${title}`}>
            {mediaContent.detailsLabel}
          </a>
        </div>
      </div>
    </article>
  );
}

function NewsCard({ item, Heading }: ArticleProps) {
  return (
    <article className={`${styles.card} ${styles.newsCard}`} data-hover-card>
      <NewsPhoto image={item.image} />
      <div className={styles.cardBody}>
        <PublishedDate date={item.date} />
        <Heading className={styles.articleTitle}><a href={item.href || newsHref(item.id)}>{item.title}</a></Heading>
        <ul className={styles.tags}>
          {item.categories.map((id) => (
            <li key={id}>{mediaContent.categories.find((category) => category.id === id)?.label}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function NewsFeed({ embedded }: { embedded: boolean }) {
  const { allLabel, categories, categoryLabel, emptyLabel, filterLabel, news, searchLabel } = mediaContent;
  const [category, setCategory] = useState<Category>("all");
  const [query, setQuery] = useState("");
  const words = normalizeArabic(query).split(/\s+/).filter(Boolean);
  const results = news.filter((item: NewsItem) => {
    if (category !== "all" && !item.categories.includes(category)) return false;
    const searchable = normalizeArabic(`${item.title} ${item.description}`);
    return words.every((word) => searchable.includes(word));
  });
  const featured = results.find((item) => item.featured);
  const otherItems = results.filter((item) => item !== featured);
  const tabs = [{ id: "all", label: allLabel }, ...categories] as const;
  const Heading = embedded ? "h3" : "h2";

  return (
    <>
      <div className={styles.tabs} role="group" aria-label={categoryLabel}>
        {tabs.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={id === category} onClick={() => setCategory(id)}>
            {label}
          </button>
        ))}
      </div>
      <div className={styles.controls}>
        <div className={styles.search} role="search">
          <Icon name="search" />
          <input type="search" aria-label={searchLabel} placeholder={searchLabel} value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
        <label className={styles.filter}>
          <span className={styles.filterIcon}><Icon name="filter" /></span>
          <select aria-label={filterLabel} value={category === "all" ? "" : category} onChange={(event) => setCategory((event.target.value || "all") as Category)}>
            <option value="" disabled>{filterLabel}</option>
            {tabs.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
          </select>
          <span className={styles.chevron}><Icon name="chevronDown" /></span>
        </label>
      </div>
      <div data-motion="cards" data-motion-from="right">
        {featured && <FeaturedArticle item={featured} Heading={Heading} />}
        {otherItems.length > 0 && (
          <div className={styles.newsGrid}>
            {otherItems.map((item) => <NewsCard key={item.id} item={item} Heading={Heading} />)}
          </div>
        )}
        {results.length === 0 && <p className={styles.empty} role="status">{emptyLabel}</p>}
      </div>
    </>
  );
}
