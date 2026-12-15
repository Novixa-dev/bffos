import Image from "next/image";
import type { ReactNode } from "react";
import { homeContent } from "./content";
import { DonationSection } from "./donations/donation-section";
import { DonationAppeal } from "./donations/donation-appeal";
import { Icon } from "./icons";
import { HomeNews } from "./home-news/home-news";
import { HomeMotion } from "./home-motion";
import { MediaCenter } from "./media-center/media-center";
import { WorkSections } from "./work/work-sections";

type Destination = { label: string; href: string };

function Action({ item, className, children }: {
  item: Destination;
  className: string;
  children?: ReactNode;
}) {
  return (
    <a className={className} href={item.href || undefined} aria-disabled={item.href ? undefined : true} aria-label={item.label}>
      {children ?? item.label}
    </a>
  );
}

export default function Home() {
  const { hero, statistics } = homeContent;

  return (
    <main id="home-main">
      <HomeMotion />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-stage">
          <div className="hero-pattern" aria-hidden="true" />
          <div className="hero-inner page-width">
            <div className="hero-copy" data-motion="hero-copy">
              <h1 id="hero-title">{hero.title.map((line) => <span key={line}>{line}</span>)}</h1>
              <p>{hero.description}</p>
              <div className="hero-actions">
                <Action item={hero.programs} className="hero-button primary" />
                <Action item={hero.stories} className="hero-button secondary">
                  <Icon name="play" />
                  {hero.stories.label}
                </Action>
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

        <div className="stats page-width" aria-label={homeContent.statisticsLabel}>
          <ul className="stats-list" data-motion="grid" data-motion-from="bottom" data-motion-count>
            {statistics.map(({ value, label, icon }) => (
              <li className="stat" key={icon} data-hover-card>
                <span className="stat-icon"><Icon name={icon} /></span>
                <span className="stat-copy">
                  <bdi className="stat-value" dir="ltr">
                    <span className="stat-target">{value}+</span>
                    <span aria-hidden="true" data-stat-value={value}>{value}+</span>
                  </bdi>
                  <span className="stat-label">{label}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <WorkSections embedded />
      <HomeNews />
      <MediaCenter />
      <DonationAppeal />
      <DonationSection />
    </main>
  );
}
