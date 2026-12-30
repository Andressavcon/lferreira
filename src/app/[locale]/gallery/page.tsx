import { setRequestLocale } from "next-intl/server";
import Gallery from "@/components/Gallery/Gallery";
import { pageMetadata, type PageProps } from "@/lib/seo";

export const generateMetadata = pageMetadata("gallery");

export default async function GalleryPage({ params }: PageProps) {
	setRequestLocale((await params).locale);

	return <Gallery />;
}
