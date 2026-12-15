import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { homeContent } from "../content";
import { DonationAppeal } from "../donations/donation-appeal";
import { DonationSection } from "../donations/donation-section";
import { HomeMotion } from "../home-motion";
import { HomeNews } from "../home-news/home-news";
import { isLocale, localizePath, type Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import { Icon } from "../icons";
import { MediaCenter } from "../media-center/media-center";
import { WorkSections } from "../work/work-sections";

type Props = { params: Promise<{ locale: string }> };

export default async function Home({ params }: Props) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const { hero, statistics } = homeContent;

  return (
    <main id="home-main">
      <HomeMotion />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-stage">
          <div className="hero-pattern" aria-hidden="true" />
          <div className="hero-inner page-width">
            <div className="hero-copy" data-motion="hero-copy">
              <h1 id="hero-title">{dict.hero.title.map((line) => <span key={line}>{line}</span>)}</h1>
              <p>{dict.hero.description}</p>
              <div className="hero-actions">
                <Link href={localizePath(locale, "/work")} className="hero-button primary">
                  {dict.hero.programs}
                </Link>
                <Link href={localizePath(locale, "/media-center")} className="hero-button secondary">
                  <Icon name="play" />
                  {dict.hero.stories}
                </Link>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-decoration" aria-hidden="true" />
            <div className="hero-photo graduates" data-motion="hero-photo">
              <Image src={hero.graduates.src} alt={hero.graduates.alt} fill sizes="(max-width: 900px) 66vw, 360px" preload unoptimized />
            </div>
            <div className="hero-photo students" data-motion="hero-photo">
              <Image src={hero.students.src} alt={hero.students.alt} fill sizes="(max-width: 900px) 56vw, 305px" preload unoptimized />
            </div>
          </div>
        </div>

        <div className="stats page-width" aria-label={dict.hero.statsLabel}>
          <ul className="stats-list" data-motion="grid" data-motion-from="bottom" data-motion-count>
            {statistics.map(({ value, icon }) => (
              <li className="stat" key={icon} data-hover-card>
                <span className="stat-icon"><Icon name={icon} /></span>
                <span className="stat-copy">
                  <bdi className="stat-value" dir="ltr">
                    <span className="stat-target">{value}+</span>
                    <span aria-hidden="true" data-stat-value={value}>{value}+</span>
                  </bdi>
                  <span className="stat-label">{dict.hero.stats[icon]}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <WorkSections embedded locale={locale} />
      <HomeNews />
      <MediaCenter locale={locale} />
      <DonationAppeal locale={locale} />
      <DonationSection />
    </main>
  );
}
