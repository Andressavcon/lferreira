import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/artist";
import { alternateLanguages, PAGES, type PageKey } from "@/lib/seo";
import { routing } from "@/navigation";

export default function sitemap(): MetadataRoute.Sitemap {
	return (Object.keys(PAGES) as PageKey[]).flatMap((page) =>
		routing.locales.map((locale) => ({
			url: `${SITE_URL}/${locale}${PAGES[page]}`,
			alternates: { languages: alternateLanguages(page, SITE_URL) },
		}))
	);
}
