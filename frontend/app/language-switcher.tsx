"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Icon } from "./icons";
import {
  LOCALE_META,
  LOCALES,
  switchLocalePath,
  type Locale,
} from "./i18n/config";
import { getDictionary } from "./i18n/dictionaries";
import { useLocale } from "./i18n/locale-context";
import styles from "./language-switcher.module.css";

export function LanguageSwitcher({ onSelect }: { onSelect?: () => void }) {
  const { locale, config } = useLocale();
  const dict = getDictionary(locale);
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleOutsideClick(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function selectLocale(target: Locale) {
    setOpen(false);
    onSelect?.();
    if (target === locale) return;
    const nextPath = switchLocalePath(pathname || "/", target);
    router.push(nextPath);
  }

  return (
    <div className={styles.wrapper} ref={containerRef}>
      <button
        type="button"
        className={styles.trigger}
        aria-label={dict.tools.selectLanguage}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <Icon name="globe" />
        <span className={styles.code}>{config.shortCode}</span>
      </button>

      {open && (
        <ul className={styles.menu} role="menu" aria-label={dict.tools.selectLanguage}>
          {LOCALES.map((code) => {
            const item = LOCALE_META[code];
            const active = code === locale;
            return (
              <li key={code} role="none">
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  lang={item.code}
                  dir={item.dir}
                  className={`${styles.option} ${active ? styles.active : ""}`}
                  onClick={() => selectLocale(code)}
                >
                  <span className={styles.native}>{item.nativeName}</span>
                  <span className={styles.meta}>
                    <span className={styles.badge}>{item.shortCode}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
