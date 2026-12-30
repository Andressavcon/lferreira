import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import SpotifyLab from "@/components/player/SpotifyLab";
import type { PageProps } from "@/lib/seo";

export const metadata: Metadata = {
	title: "Lab | LFERREIRA",
	robots: { index: false, follow: false },
};

export default async function LabPage({ params }: PageProps) {
	setRequestLocale((await params).locale);

	return <SpotifyLab />;
}
