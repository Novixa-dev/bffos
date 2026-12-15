"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { newsArchiveHref, newsHref } from "../detail-links";
import { localizePath } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import { useLocale } from "../i18n/locale-context";
import { Icon } from "../icons";
import { homeNewsContent as content, newsArchive, type Category, type HomeNewsItem } from "./content";
import styles from "./home-news.module.css";

function ArticleMeta({ item, formatDate }: { item: HomeNewsItem; formatDate: Intl.DateTimeFormat }) {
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
  const { locale, dir, config } = useLocale();
  const dict = getDictionary(locale).homeNews;
  const [category, setCategory] = useState<Category | "all">("all");
  const [navigation, setNavigation] = useState({ previous: false, next: false });
  const track = useRef<HTMLDivElement>(null);
  const news = archive ? newsArchive : content.news;
  const items = news.filter((item) => category === "all" || item.categories.includes(category));
  const tabs = [
    { id: "all" as const, label: dict.allLabel },
    ...content.categories.map(({ id, label }) => ({ id, label: dict.categories[id] ?? label })),
  ];

  const formatDate = useMemo(
    () =>
      new Intl.DateTimeFormat(config.intlLocale, {
        day: "numeric",
        month: "long",
        year: "numeric",
        numberingSystem: "latn",
        timeZone: "UTC",
      }),
    [config.intlLocale]
  );

  useEffect(() => {
    const viewport = track.current;
    if (!viewport) return;
    const observer = new ResizeObserver(() => updateNavigation(viewport));
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [category, dir]);

  function updateNavigation(viewport: HTMLDivElement) {
    const distance = Math.abs(viewport.scrollLeft);
    setNavigation({
      previous: distance > 1,
      next: viewport.scrollWidth - viewport.clientWidth - distance > 1,
    });
  }

  function move(step: 1 | -1) {
    const viewport = track.current;
    const first = viewport?.firstElementChild;
    if (!viewport || !first) return;
    const gap = parseFloat(getComputedStyle(viewport).columnGap) || 0;
    const delta = (first.getBoundingClientRect().width + gap) * step;
    const signedDelta = dir === "rtl" ? -delta : delta;
    viewport.scrollBy({
      left: signedDelta,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section className={styles.section} id={archive ? "news-archive" : "news"} aria-labelledby={archive ? "archive-news-title" : "home-news-title"}>
      <div className="page-width page-width-aligned">
        <header className={styles.heading} data-motion="reveal">
          <h2 id={archive ? "archive-news-title" : "home-news-title"}>{dict.title}</h2>
          <span>{news.length} {dict.countLabel}</span>
        </header>

        <div className={styles.toolbar} data-motion="reveal" data-motion-from="left">
          <div className={styles.tabs} role="group" aria-label={dict.categoriesLabel}>
            {tabs.map(({ id, label }) => (
              <button key={id} type="button" aria-pressed={category === id} onClick={() => {
                track.current?.scrollTo({ left: 0, behavior: "instant" });
                setCategory(id);
              }}>{label}</button>
            ))}
          </div>
          {!archive && (
            <div className={styles.actions}>
              <Link className={styles.browse} href={newsArchiveHref(locale)}>
                {dict.browseLabel}
                <span className="dir-icon" aria-hidden="true"><Icon name="arrowLeft" /></span>
              </Link>
              <button type="button" aria-label={dict.previousLabel} aria-controls="home-news-cards" disabled={!navigation.previous} onClick={() => move(-1)}>
                <span className="dir-icon" aria-hidden="true"><Icon name="chevronRight" /></span>
              </button>
              <button type="button" aria-label={dict.nextLabel} aria-controls="home-news-cards" disabled={!navigation.next} onClick={() => move(1)}>
                <span className="dir-icon" aria-hidden="true"><Icon name="chevronLeft" /></span>
              </button>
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
                      <ArticleMeta item={item} formatDate={formatDate} />
                      <h3>{item.title}</h3>
                      {item.description && <p className={styles.summary}>{item.description}</p>}
                      <div className={styles.cardFooter}>
                        <Link className={styles.details} href={item.href ? localizePath(locale, item.href) : newsHref(item.id, locale)}>
                          {dict.detailsLabel}
                          <span className="dir-icon" aria-hidden="true"><Icon name="arrowLeft" /></span>
                        </Link>
                        {item.minutes > 0 && (
                          <span className={styles.readTime}>
                            <Icon name="clock" />
                            {item.minutes} {item.minutes === 2 ? dict.minuteSingular : dict.minutePlural}
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          ) : <p role="status">{dict.emptyLabel}</p>}
        </div>
      </div>
    </section>
  );
}
