"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { homeContent } from "./content";
import { localizePath } from "./i18n/config";
import { getDictionary } from "./i18n/dictionaries";
import { useLocale } from "./i18n/locale-context";
import { Icon } from "./icons";
import { LanguageSwitcher } from "./language-switcher";

function NavigationLinks({ pathname }: { pathname: string }) {
  const { locale } = useLocale();
  const dict = getDictionary(locale);
  const items = [
    { label: dict.nav.home, href: localizePath(locale, "/") },
    { label: dict.nav.about, href: localizePath(locale, "/about") },
    { label: dict.nav.governance, href: localizePath(locale, "/governance") },
    { label: dict.nav.mediaCenter, href: localizePath(locale, "/media-center") },
    { label: dict.nav.work, href: localizePath(locale, "/work") },
    { label: dict.nav.branches, href: localizePath(locale, "/branches") },
    { label: dict.nav.contact, href: localizePath(locale, "/contact") },
  ];

  return items.map(({ label, href }) => (
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
      {label}
    </Link>
  ));
}

function HeaderTools() {
  const { locale } = useLocale();
  const dict = getDictionary(locale);

  return (
    <div className="header-tools">
      <Link href={localizePath(locale, "/#donations")} className="donate">
        <Icon name="donation" />
        {dict.tools.donate}
      </Link>
      <Link
        className="icon-link"
        href={localizePath(locale, "/media-center/news")}
        aria-label={dict.tools.search}
      >
        <Icon name="search" />
      </Link>
      <LanguageSwitcher />
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { locale } = useLocale();
  const dict = getDictionary(locale);
  const { brand } = homeContent;

  return (
    <header className="site-header" id="top">
      <div className="header-inner page-width page-width-aligned">
        <Link className="brand" href={localizePath(locale, "/")} aria-label={dict.brand.logoAlt}>
          <Image src={brand.image.src} alt={dict.brand.logoAlt} width={46} height={46} unoptimized />
          <span className="brand-text" aria-hidden="true">
            {dict.brand.lines.map((line) => <span key={line}>{line}</span>)}
            <small lang={locale === "ar" ? "en" : "ar"} dir={locale === "ar" ? "ltr" : "rtl"}>
              {dict.brand.subtitle}
            </small>
          </span>
        </Link>

        <nav className="desktop-navigation" aria-label={dict.nav.label}>
          <NavigationLinks pathname={pathname} />
        </nav>
        <HeaderTools />

        <details className="mobile-navigation">
          <summary aria-label={dict.nav.menuLabel}><Icon name="menu" /></summary>
          <nav aria-label={dict.nav.label} onClick={(event) => {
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
