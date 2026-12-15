import { DEFAULT_LOCALE, localizePath, type Locale } from "./i18n/config";

export const newsArchiveHref = (locale: Locale = DEFAULT_LOCALE) =>
  localizePath(locale, "/media-center/news");

export const newsHref = (id: string, locale: Locale = DEFAULT_LOCALE) =>
  localizePath(locale, `/media-center/news/${id}`);

export const projectHref = (id: string, locale: Locale = DEFAULT_LOCALE) =>
  localizePath(locale, `/work/projects/${id}`);

export const sectorHref = (id: string, locale: Locale = DEFAULT_LOCALE) =>
  localizePath(locale, `/work/sectors/${id}`);
