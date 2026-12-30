import { getTranslations, setRequestLocale } from "next-intl/server";
import VideoGrid from "@/components/home/VideoGrid";
import page from "@/components/ui/page.module.css";
import ui from "@/components/ui/ui.module.css";
import { artist } from "@/content/artist";
import { videoItem, videos } from "@/content/videos";
import { pageMetadata, type PageProps } from "@/lib/seo";

export const generateMetadata = pageMetadata("videos");

export default async function VideosPage({ params }: PageProps) {
	const { locale } = await params;
	setRequestLocale(locale);
	const t = await getTranslations("videos");

	return (
		<main data-page data-tone="light" className={`${page.page} ${page.light}`}>
			<h1 className={ui.title}>{t("title")}</h1>
			<VideoGrid
				items={videos.map((video) => videoItem(video, locale, true))}
				columns={2}
				priority
			/>
			<a
				href={artist.links.youtube}
				target="_blank"
				rel="noopener noreferrer"
				className={`${ui.ghost} ${page.more}`}
			>
				{t("channel")}
			</a>
		</main>
	);
}
