import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/artist";
import { products } from "@/content/products";
import { alternateLanguages, HIDDEN, PAGES, type PageKey } from "@/lib/seo";
import { routing } from "@/navigation";

const paths = [
	...(Object.keys(PAGES) as PageKey[])
		.filter((page) => !HIDDEN.includes(page))
		.map((page) => PAGES[page]),
	...products.map(({ slug }) => `/shop/${slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
	return paths.flatMap((path) =>
		routing.locales.map((locale) => ({
			url: `${SITE_URL}/${locale}${path}`,
			alternates: { languages: alternateLanguages(path, SITE_URL) },
		}))
	);
}
