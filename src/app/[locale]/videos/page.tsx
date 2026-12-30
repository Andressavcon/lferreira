import { setRequestLocale } from "next-intl/server";
import Videos from "@/components/Videos/Videos";
import { pageMetadata, type PageProps } from "@/lib/seo";

export const generateMetadata = pageMetadata("videos");

export default async function VideosPage({ params }: PageProps) {
	setRequestLocale((await params).locale);

	return <Videos />;
}
