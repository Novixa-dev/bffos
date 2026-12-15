import type { MetadataRoute } from "next";
import { newsArchive } from "./home-news/content";
import { absoluteUrl } from "./seo";
import { workContent } from "./work/content";

const STATIC_LAST_MODIFIED = new Date("2026-12-15");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: absoluteUrl("/about"),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/work"),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/media-center"),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/media-center/news"),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/governance"),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/branches"),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/contact"),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const sectorPages: MetadataRoute.Sitemap = workContent.sectors.items.map((sector) => ({
    url: absoluteUrl(`/work/sectors/${sector.id}`),
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const projectPages: MetadataRoute.Sitemap = workContent.projects.items.map((project) => ({
    url: absoluteUrl(`/work/projects/${project.id}`),
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const newsPages: MetadataRoute.Sitemap = newsArchive.map((article) => ({
    url: absoluteUrl(`/media-center/news/${article.id}`),
    lastModified: article.date ? new Date(article.date) : STATIC_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...sectorPages, ...projectPages, ...newsPages];
}
