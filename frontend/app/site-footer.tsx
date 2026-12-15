import Image from "next/image";
import { homeContent } from "./content";
import { Icon } from "./icons";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  const { brand, footer } = homeContent;

  return (
    <footer className={styles.footer}>
      <div className="page-width page-width-aligned">
        <div className={styles.content}>
          <div>
            <a className={styles.brand} href={brand.href}>
              <Image src={brand.image.src} alt="" width={48} height={48} unoptimized />
              <span>{brand.lines.join(" ")}</span>
            </a>
            <p className={styles.description}>{footer.description}</p>
          </div>

          <nav aria-label={footer.navigationLabel}>
            <ul className={styles.links}>
              {footer.links.map(({ label, href }) => (
                <li key={href}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </nav>

          <a href="#top" className={styles.backToTop}>
            <Icon name="arrowUp" />
            {footer.backToTop}
          </a>
        </div>
        <p className={styles.copyright}><span aria-hidden="true">©</span> {footer.copyright}</p>
      </div>
    </footer>
  );
}
