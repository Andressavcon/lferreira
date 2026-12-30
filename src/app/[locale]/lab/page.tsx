import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Opening from "@/components/opening/Opening";
import TrackList from "@/components/player/TrackList";
import media from "@/content/media.json";
import type { PageProps } from "@/lib/seo";

export const metadata: Metadata = {
	title: "Lab | LFERREIRA",
	robots: { index: false, follow: false },
};

export default async function LabPage({ params }: PageProps) {
	setRequestLocale((await params).locale);
	const t = await getTranslations("opening");

	return (
		<main>
			<Opening blur={media["/media/travessia.jpg"].blurDataURL} />
			<section className="mx-auto max-w-3xl px-4 py-24">
				<h2 className="font-title text-4xl">{t("tracks")}</h2>
				<TrackList />
			</section>
		</main>
	);
}
