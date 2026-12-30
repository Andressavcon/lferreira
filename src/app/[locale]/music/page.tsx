import { setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import Music from "@/components/Music/Music";
import { SITE_URL } from "@/content/artist";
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

	return (
		<>
			<JsonLd data={recordings} />
			<Music />
		</>
	);
}
