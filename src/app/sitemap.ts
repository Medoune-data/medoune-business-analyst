import type { MetadataRoute } from "next";
import { SITE_URL, isPublished, listEntries, type Entry } from "@/lib/content";

// Mis à jour toutes les 10 minutes : une nouvelle analyse apparaît seule dans le sitemap
export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/projets`, changeFrequency: "monthly", priority: 0.7 },
  ];

  let entries: Entry[] = [];
  try {
    entries = await listEntries();
  } catch {
    // En cas de souci Firestore, on garde au moins les pages fixes
  }

  const dynamic: MetadataRoute.Sitemap = entries.filter(isPublished).map((e) => ({
    url: `${SITE_URL}/${e.type === "analyse" ? "blog" : "projets"}/${e.id}`,
    lastModified: e.updatedAt ?? e.createdAt ?? undefined,
    changeFrequency: "monthly" as const,
    priority: e.type === "analyse" ? 0.8 : 0.6,
  }));

  return [...pages, ...dynamic];
}
