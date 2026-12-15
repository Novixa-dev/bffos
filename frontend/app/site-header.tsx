"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { homeContent } from "./content";
import { Icon } from "./icons";

function NavigationLinks({ pathname }: { pathname: string }) {
  return homeContent.navigation.map(({ label, href }) => (
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
      {label}
    </Link>
  ));
}

function HeaderTools() {
  const { donate, search, language } = homeContent.tools;

  return (
    <div className="header-tools">
      <Link href={donate.href} className="donate"><Icon name="donation" />{donate.label}</Link>
      <a className="icon-link" href={search.href || undefined} aria-disabled={!search.href || undefined} aria-label={search.label}><Icon name="search" /></a>
      <a className="icon-link" href={language.href || undefined} aria-disabled={!language.href || undefined} aria-label={language.label}><Icon name="globe" /></a>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { brand, menuLabel, navigationLabel } = homeContent;

  return (
    <header className="site-header" id="top">
      <div className="header-inner page-width page-width-aligned">
        <Link className="brand" href={brand.href} aria-label={brand.image.alt}>
          <Image src={brand.image.src} alt={brand.image.alt} width={46} height={46} unoptimized />
          <span className="brand-text" aria-hidden="true">
            {brand.lines.map((line) => <span key={line}>{line}</span>)}
            <small lang="en" dir="ltr">{brand.english}</small>
          </span>
        </Link>

        <nav className="desktop-navigation" aria-label={navigationLabel}>
          <NavigationLinks pathname={pathname} />
        </nav>
        <HeaderTools />

        <details className="mobile-navigation">
          <summary aria-label={menuLabel}><Icon name="menu" /></summary>
          <nav aria-label={navigationLabel} onClick={(event) => {
            if ((event.target as Element).closest("a[href]")) {
              event.currentTarget.closest("details")?.removeAttribute("open");
            }
          }}>
            <NavigationLinks pathname={pathname} />
            <HeaderTools />
          </nav>
        </details>
      </div>
    </header>
  );
}
