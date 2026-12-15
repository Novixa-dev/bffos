export const LOCALES = ["ar", "en", "fr", "tr", "id", "ur"] as const;

export type Locale = (typeof LOCALES)[number];
export type Direction = "rtl" | "ltr";

export const DEFAULT_LOCALE: Locale = "ar";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export type LocaleConfig = {
  code: Locale;
  shortCode: string;
  name: string;
  nativeName: string;
  dir: Direction;
  ogLocale: string;
  intlLocale: string;
};

/**
 * Central locale registry.
 * Adding a new language only requires adding its config here and a dictionary entry.
 */
export const LOCALE_META: Record<Locale, LocaleConfig> = {
  ar: {
    code: "ar",
    shortCode: "AR",
    name: "Arabic",
    nativeName: "العربية",
    dir: "rtl",
    ogLocale: "ar_YE",
    intlLocale: "ar-YE",
  },
  en: {
    code: "en",
    shortCode: "EN",
    name: "English",
    nativeName: "English",
    dir: "ltr",
    ogLocale: "en_US",
    intlLocale: "en-US",
  },
  fr: {
    code: "fr",
    shortCode: "FR",
    name: "French",
    nativeName: "Français",
    dir: "ltr",
    ogLocale: "fr_FR",
    intlLocale: "fr-FR",
  },
  tr: {
    code: "tr",
    shortCode: "TR",
    name: "Turkish",
    nativeName: "Türkçe",
    dir: "ltr",
    ogLocale: "tr_TR",
    intlLocale: "tr-TR",
  },
  id: {
    code: "id",
    shortCode: "ID",
    name: "Indonesian",
    nativeName: "Bahasa Indonesia",
    dir: "ltr",
    ogLocale: "id_ID",
    intlLocale: "id-ID",
  },
  ur: {
    code: "ur",
    shortCode: "UR",
    name: "Urdu",
    nativeName: "اردو",
    dir: "rtl",
    ogLocale: "ur_PK",
    intlLocale: "ur-PK",
  },
};

export function isLocale(value: string | undefined | null): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

export function getLocaleConfig(locale: Locale): LocaleConfig {
  return LOCALE_META[locale] ?? LOCALE_META[DEFAULT_LOCALE];
}

export function getDirection(locale: Locale): Direction {
  return getLocaleConfig(locale).dir;
}

export function stripLocale(pathname: string): { locale: Locale | null; pathWithoutLocale: string } {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const segments = normalized.split("/");
  const first = segments[1];
  if (isLocale(first)) {
    const rest = `/${segments.slice(2).join("/")}`;
    return { locale: first, pathWithoutLocale: rest === "/" ? "/" : rest.replace(/\/+$/, "") };
  }
  return { locale: null, pathWithoutLocale: normalized === "/" ? "/" : normalized.replace(/\/+$/, "") };
}

export function localizePath(locale: Locale, path = "/"): string {
  if (!path) return "";
  if (/^(https?:\/\/|mailto:|tel:|#)/i.test(path)) return path;

  const [rawPath, hash] = path.split("#");
  const { pathWithoutLocale } = stripLocale(rawPath || "/");
  const localized = pathWithoutLocale === "/" ? `/${locale}` : `/${locale}${pathWithoutLocale}`;
  return hash ? `${localized}#${hash}` : localized;
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const { pathWithoutLocale } = stripLocale(pathname);
  return localizePath(targetLocale, pathWithoutLocale);
}

export function resolvePreferredLocale(
  cookieLocale?: string | null,
  acceptLanguage?: string | null
): Locale {
  if (isLocale(cookieLocale)) return cookieLocale;

  if (acceptLanguage) {
    const candidates = acceptLanguage
      .split(",")
      .map((part) => {
        const [tag, ...params] = part.trim().split(";");
        const qParam = params.find((p) => p.trim().startsWith("q="));
        const q = qParam ? parseFloat(qParam.trim().slice(2)) : 1;
        return { lang: tag.toLowerCase().split("-")[0], q: Number.isNaN(q) ? 0 : q };
      })
      .sort((a, b) => b.q - a.q);

    for (const candidate of candidates) {
      if (isLocale(candidate.lang)) return candidate.lang;
    }
  }

  return DEFAULT_LOCALE;
}
