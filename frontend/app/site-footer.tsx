import Image from "next/image";
import Link from "next/link";
import { homeContent } from "./content";
import { DEFAULT_LOCALE, localizePath, type Locale } from "./i18n/config";
import { getDictionary } from "./i18n/dictionaries";
import { Icon } from "./icons";
import styles from "./site-footer.module.css";

export function SiteFooter({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const { brand } = homeContent;
  const dict = getDictionary(locale);
  const links = [
    { label: dict.footer.work, href: localizePath(locale, "/work") },
    { label: dict.footer.projects, href: localizePath(locale, "/work#projects") },
    { label: dict.footer.news, href: localizePath(locale, "/media-center#media-news") },
  ];

  return (
    <footer className={styles.footer}>
      <div className="page-width page-width-aligned">
        <div className={styles.content}>
          <div>
            <Link className={styles.brand} href={localizePath(locale, "/")}>
              <Image src={brand.image.src} alt="" width={48} height={48} unoptimized />
              <span>{dict.brand.name}</span>
            </Link>
            <p className={styles.description}>{dict.footer.description}</p>
          </div>

          <nav aria-label={dict.footer.navigationLabel}>
            <ul className={styles.links}>
              {links.map(({ label, href }) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <a href="#top" className={styles.backToTop}>
            <Icon name="arrowUp" />
            {dict.footer.backToTop}
          </a>
        </div>
        <p className={styles.copyright}><span aria-hidden="true">©</span> {dict.footer.copyright}</p>
      </div>
    </footer>
  );
}
