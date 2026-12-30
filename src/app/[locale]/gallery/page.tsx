import { getTranslations, setRequestLocale } from "next-intl/server";
import Gallery from "@/components/Gallery/Gallery";
import page from "@/components/ui/page.module.css";
import ui from "@/components/ui/ui.module.css";
import { gallery } from "@/content/photos";
import { pageMetadata, type PageProps } from "@/lib/seo";

export const generateMetadata = pageMetadata("gallery");

export default async function GalleryPage({ params }: PageProps) {
	setRequestLocale((await params).locale);
	const t = await getTranslations();
	const blocks = gallery.map(({ layout, photos }) => ({
		layout,
		photos: photos.map((photo) => ({ ...photo, alt: t(photo.alt) })),
	}));

	return (
		<main data-page data-tone="dark" className={page.page}>
			<h1 className={ui.title}>{t("gallery.title")}</h1>
			<Gallery blocks={blocks} />
		</main>
	);
}
