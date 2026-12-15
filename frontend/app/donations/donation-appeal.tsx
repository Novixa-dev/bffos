import Image from "next/image";
import { homeContent } from "../content";
import { DEFAULT_LOCALE, type Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import { Icon } from "../icons";
import styles from "./donation-appeal.module.css";

export function DonationAppeal({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const { photos, action } = homeContent.donationAppeal;
  const dict = getDictionary(locale);

  return (
    <section className={styles.section} id="support-students" aria-labelledby="support-students-title">
      <div className="page-width page-width-aligned">
        <div className={styles.card} data-motion="reveal" data-motion-from="bottom" data-hover-card>
          <div className={styles.copy}>
            <h2 id="support-students-title">{dict.donationAppeal.title}</h2>
            <p>{dict.donationAppeal.description}</p>
          </div>

          <div className={styles.photos}>
            {photos.map(({ src, alt, position }) => (
              <div className={styles.photo} key={src}>
                <Image src={src} alt={alt} fill sizes="(max-width: 600px) 45vw, 225px" style={{ objectPosition: position }} unoptimized />
              </div>
            ))}
          </div>

          <a className={styles.action} href={action.href}>
            <Icon name="donation" />
            {dict.donationAppeal.action}
            <span className="dir-icon" aria-hidden="true"><Icon name="arrowLeft" /></span>
          </a>
        </div>
      </div>
    </section>
  );
}
