import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "@/navigation";

export const PAGES = {
	home: "",
	about: "/about",
	music: "/music",
	gallery: "/gallery",
	videos: "/videos",
	shop: "/shop",
	contact: "/contact",
} as const;

export type PageKey = keyof typeof PAGES;

const HREFLANG = { pt: "pt-BR", en: "en" } as const;

// A home usa o arquivo opengraph-image.png.
const OG_IMAGE: Partial<Record<PageKey, string>> = {
	about: "/media/about.jpg",
	music: "/media/gallery/20.jpg",
	gallery: "/media/gallery/1.jpg",
	videos: "/media/gallery/10.jpg",
	shop: "/media/gallery/8.jpg",
	contact: "/media/gallery/6.jpg",
};

export const alternateLanguages = (page: PageKey, base = "") => ({
	...Object.fromEntries(
		routing.locales.map((l) => [HREFLANG[l], `${base}/${l}${PAGES[page]}`])
	),
	"x-default": `${base}/${routing.defaultLocale}${PAGES[page]}`,
});

export type PageProps = { params: Promise<{ locale: string }> };

export const pageMetadata =
	(page: PageKey) =>
	async ({ params }: PageProps): Promise<Metadata> => {
		const { locale } = await params;
		const t = await getTranslations({ locale, namespace: "seo" });
		const title = t(`${page}.title`);
		const description = t(`${page}.description`);
		const url = `/${locale}${PAGES[page]}`;
		const image = OG_IMAGE[page];

		return {
			title,
			description,
			alternates: { canonical: url, languages: alternateLanguages(page) },
			openGraph: {
				title,
				description,
				url,
				siteName: "LFERREIRA",
				type: "website",
				locale: locale === "pt" ? "pt_BR" : "en_US",
				...(image && { images: [image] }),
			},
			twitter: { card: "summary_large_image" },
		};
	};
