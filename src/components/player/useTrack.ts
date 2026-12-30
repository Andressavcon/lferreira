import { useTranslations } from "next-intl";
import { FEATURED_SLUG, releases, type Release } from "@/content/releases";
import { usePlayer } from "./PlayerProvider";
import { findRelease } from "./spotify";

export const featured = releases.find(({ slug }) => slug === FEATURED_SLUG)!;

export function useTrack() {
	const t = useTranslations();
	const { status, playingUri, requestedUri, playTrack, toggle } = usePlayer();

	const waiting = status === "loading" || status === "blocked";
	const started = status !== "idle" && status !== "error";
	const found = findRelease(waiting ? requestedUri : playingUri);
	const current = started ? found : undefined;
	const label = {
		idle: "",
		error: "",
		loading: t("player.loading"),
		blocked: t("player.blocked"),
		playing: t("music.playing"),
		paused: t("music.paused"),
	}[status];

	return {
		started,
		current,
		label,
		playing: status === "playing",
		press: (release: Release) =>
			release === current && status !== "loading" ? toggle() : playTrack(release.spotify),
	};
}
