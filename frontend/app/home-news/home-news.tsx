"use client";

import Image from "next/image";
import Link from "next/link";
import { newsArchiveHref, newsHref } from "../detail-links";
import { useEffect, useRef, useState } from "react";
import { Icon } from "../icons";
import { homeNewsContent as content, newsArchive, type Category, type HomeNewsItem } from "./content";
import styles from "./home-news.module.css";

const formatDate = new Intl.DateTimeFormat("ar-YE", { day: "numeric", month: "long", year: "numeric", numberingSystem: "latn", timeZone: "UTC" });

function ArticleMeta({ item }: { item: HomeNewsItem }) {
  return (
    <div className={styles.meta}>
      <div>
        {item.date && <time dateTime={item.date}><Icon name="calendar" />{formatDate.format(new Date(item.date))}</time>}
        {item.location && <span><Icon name="pin" />{item.location}</span>}
      </div>
      <span><Icon name="people" />{item.organization}</span>
    </div>
  );
}

export function HomeNews({ archive = false }: { archive?: boolean }) {
  const [category, setCategory] = useState<Category | "all">("all");
  const [navigation, setNavigation] = useState({ previous: false, next: false });
  const track = useRef<HTMLDivElement>(null);
  const news = archive ? newsArchive : content.news;
  const items = news.filter((item) => category === "all" || item.categories.includes(category));
  const tabs = [{ id: "all", label: content.allLabel }, ...content.categories] as const;

  useEffect(() => {
    const viewport = track.current;
    if (!viewport) return;
    const observer = new ResizeObserver(() => updateNavigation(viewport));
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [category]);

  function updateNavigation(viewport: HTMLDivElement) {
    const distance = Math.abs(viewport.scrollLeft);
    setNavigation({
      previous: distance > 1,
      next: viewport.scrollWidth - viewport.clientWidth - distance > 1,
    });
  }

  function move(direction: number) {
    const viewport = track.current;
    const first = viewport?.firstElementChild;
    if (!viewport || !first) return;
    const gap = parseFloat(getComputedStyle(viewport).columnGap) || 0;
    viewport.scrollBy({
      left: direction * (first.getBoundingClientRect().width + gap),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section className={styles.section} id={archive ? "news-archive" : "news"} aria-labelledby={archive ? "archive-news-title" : "home-news-title"}>
      <div className="page-width page-width-aligned">
        <header className={styles.heading} data-motion="reveal">
          <h2 id={archive ? "archive-news-title" : "home-news-title"}>{content.title}</h2>
          <span>{news.length} {content.countLabel}</span>
        </header>

        <div className={styles.toolbar} data-motion="reveal" data-motion-from="left">
          <div className={styles.tabs} role="group" aria-label={content.categoriesLabel}>
            {tabs.map(({ id, label }) => (
              <button key={id} type="button" aria-pressed={category === id} onClick={() => {
                track.current?.scrollTo({ left: 0, behavior: "instant" });
                setCategory(id);
              }}>{label}</button>
            ))}
          </div>
          {!archive && (
            <div className={styles.actions}>
              <Link className={styles.browse} href={newsArchiveHref}>{content.browseLabel}<Icon name="arrowLeft" /></Link>
              <button type="button" aria-label={content.previousLabel} aria-controls="home-news-cards" disabled={!navigation.previous} onClick={() => move(1)}><Icon name="chevronRight" /></button>
              <button type="button" aria-label={content.nextLabel} aria-controls="home-news-cards" disabled={!navigation.next} onClick={() => move(-1)}><Icon name="chevronLeft" /></button>
            </div>
          )}
        </div>

        <div data-motion="cards" data-motion-from="bottom">
          {items.length ? (
            <div className={`${styles.track} ${archive ? styles.expanded : ""}`} id={archive ? undefined : "home-news-cards"} ref={archive ? undefined : track} onScroll={(event) => updateNavigation(event.currentTarget)}>
              {items.map((item) => (
                <div className={styles.slide} key={item.id}>
                  <article className={styles.card} data-hover-card>
                    <div className={styles.photo}>
                      <Image src={item.image.src} alt={item.image.alt} fill unoptimized style={{ objectPosition: item.image.position }} />
                      <span className={styles.badge} data-tone={item.tone}>{item.badge}</span>
                    </div>
                    <div className={styles.body}>
                      <ArticleMeta item={item} />
                      <h3>{item.title}</h3>
                      {item.description && <p className={styles.summary}>{item.description}</p>}
                      <div className={styles.cardFooter}>
                        <Link className={styles.details} href={item.href || newsHref(item.id)}>
                          {content.detailsLabel}<Icon name="arrowLeft" />
                        </Link>
                        {item.minutes > 0 && <span className={styles.readTime}><Icon name="clock" />{item.minutes} {item.minutes === 2 ? "دقيقة" : "دقائق"}</span>}
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          ) : <p role="status">{content.emptyLabel}</p>}
        </div>
      </div>

    </section>
  );
}
