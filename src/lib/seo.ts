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
	presskit: "/presskit",
} as const;

export type PageKey = keyof typeof PAGES;

/** Páginas que não devem aparecer em buscas nem no sitemap. */
export const HIDDEN: PageKey[] = ["presskit"];

const HREFLANG = { pt: "pt-BR", en: "en" } as const;

// A home usa o arquivo opengraph-image.png.
const OG_IMAGE: Partial<Record<PageKey, string>> = {
	about: "/media/gallery/5.jpg",
	music: "/media/gallery/20.jpg",
	gallery: "/media/gallery/1.jpg",
	videos: "/media/gallery/10.jpg",
	shop: "/media/gallery/8.jpg",
	contact: "/media/gallery/6.jpg",
	presskit: "/media/gallery/5.jpg",
};

export const alternateLanguages = (path: string, base = "") => ({
	...Object.fromEntries(routing.locales.map((l) => [HREFLANG[l], `${base}/${l}${path}`])),
	"x-default": `${base}/${routing.defaultLocale}${path}`,
});

export type PageProps = { params: Promise<{ locale: string }> };

interface MetadataInput {
	locale: string;
	path: string;
	title: string;
	description: string;
	image?: string;
}

export const buildMetadata = ({
	locale,
	path,
	title,
	description,
	image,
}: MetadataInput): Metadata => ({
	title,
	description,
	alternates: { canonical: `/${locale}${path}`, languages: alternateLanguages(path) },
	openGraph: {
		title,
		description,
		url: `/${locale}${path}`,
		siteName: "LFERREIRA",
		type: "website",
		locale: locale === "pt" ? "pt_BR" : "en_US",
		...(image && { images: [image] }),
	},
	twitter: { card: "summary_large_image" },
});

export const pageMetadata =
	(page: PageKey) =>
	async ({ params }: PageProps): Promise<Metadata> => {
		const { locale } = await params;
		const t = await getTranslations({ locale, namespace: "seo" });

		return {
			...buildMetadata({
				locale,
				path: PAGES[page],
				title: t(`${page}.title`),
				description: t(`${page}.description`),
				image: OG_IMAGE[page],
			}),
			...(HIDDEN.includes(page) && { robots: { index: false, follow: true } }),
		};
	};
