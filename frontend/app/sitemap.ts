import type { MetadataRoute } from "next";
import { newsArchive } from "./home-news/content";
import { LOCALES, localizePath } from "./i18n/config";
import { absoluteUrl, buildLanguageAlternates } from "./seo";
import { workContent } from "./work/content";

const STATIC_LAST_MODIFIED = new Date("2026-12-15");

function buildLocalizedEntries(
  path: string,
  options: {
    lastModified: Date;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }
): MetadataRoute.Sitemap {
  const languages = buildLanguageAlternates(path);
  return LOCALES.map((locale) => ({
    url: absoluteUrl(localizePath(locale, path)),
    lastModified: options.lastModified,
    changeFrequency: options.changeFrequency,
    priority: options.priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/about", changeFrequency: "monthly", priority: 0.9 },
    { path: "/work", changeFrequency: "weekly", priority: 0.9 },
    { path: "/media-center", changeFrequency: "weekly", priority: 0.85 },
    { path: "/media-center/news", changeFrequency: "weekly", priority: 0.85 },
    { path: "/governance", changeFrequency: "monthly", priority: 0.8 },
    { path: "/branches", changeFrequency: "monthly", priority: 0.8 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  ];

  return [
    ...staticRoutes.flatMap(({ path, changeFrequency, priority }) =>
      buildLocalizedEntries(path, { lastModified: STATIC_LAST_MODIFIED, changeFrequency, priority })
    ),
    ...workContent.sectors.items.flatMap((sector) =>
      buildLocalizedEntries(`/work/sectors/${sector.id}`, {
        lastModified: STATIC_LAST_MODIFIED,
        changeFrequency: "monthly",
        priority: 0.75,
      })
    ),
    ...workContent.projects.items.flatMap((project) =>
      buildLocalizedEntries(`/work/projects/${project.id}`, {
        lastModified: STATIC_LAST_MODIFIED,
        changeFrequency: "monthly",
        priority: 0.8,
      })
    ),
    ...newsArchive.flatMap((article) =>
      buildLocalizedEntries(`/media-center/news/${article.id}`, {
        lastModified: article.date ? new Date(article.date) : STATIC_LAST_MODIFIED,
        changeFrequency: "monthly",
        priority: 0.7,
      })
    ),
  ];
}
