import { getTranslations, setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import TrackRows from "@/components/Music/TrackRows";
import page from "@/components/ui/page.module.css";
import ui from "@/components/ui/ui.module.css";
import { artist, SITE_URL } from "@/content/artist";
import { releases, trackUrl } from "@/content/releases";
import { pageMetadata, type PageProps } from "@/lib/seo";

export const generateMetadata = pageMetadata("music");

const recordings = {
	"@context": "https://schema.org",
	"@graph": releases.map((release) => ({
		"@type": "MusicRecording",
		name: release.title,
		url: trackUrl(release),
		byArtist: release.artists.map((name) => ({ "@type": "MusicGroup", name })),
		...(release.cover && { image: `${SITE_URL}${release.cover}` }),
	})),
};

export default async function MusicPage({ params }: PageProps) {
	setRequestLocale((await params).locale);
	const t = await getTranslations("music");

	return (
		<main data-page data-tone="dark" className={page.page}>
			<JsonLd data={recordings} />
			<h1 className={ui.title}>{t("title")}</h1>
			<TrackRows />
			<a
				href={artist.links.spotify}
				target="_blank"
				rel="noopener noreferrer"
				className={`${ui.ghost} ${page.more}`}
			>
				{t("more")}
			</a>
		</main>
	);
}
