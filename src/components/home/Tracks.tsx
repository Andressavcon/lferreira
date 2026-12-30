"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { usePlayer } from "@/components/player/PlayerProvider";
import { findRelease } from "@/components/player/spotify";
import { FEATURED_SLUG, releases } from "@/content/releases";
import styles from "./Music.module.css";

const SYMBOL = "/img/logo/lferreira-a.svg";
const featured = releases.find(({ slug }) => slug === FEATURED_SLUG)!;

/** A lista e a capa ao lado. Só mostram como tocando o que o Spotify confirma. */
export default function Tracks() {
	const t = useTranslations();
	const { status, playingUri, requestedUri, playTrack, toggle } = usePlayer();

	const waiting = status === "loading" || status === "blocked";
	const current = findRelease(waiting ? requestedUri : playingUri);
	const started = status !== "idle" && status !== "error";
	const shown = (started && current) || featured;
	const label = {
		idle: "",
		error: "",
		loading: t("player.loading"),
		blocked: t("player.blocked"),
		playing: t("music.playing"),
		paused: t("music.paused"),
	}[status];

	return (
		<>
			<div className={styles.art}>
				<Image
					key={shown.cover ?? SYMBOL}
					src={shown.cover ?? SYMBOL}
					alt=""
					width={300}
					height={300}
					className={shown.cover ? styles.cover : styles.symbol}
				/>
				<p>
					<b>{shown.title}</b>
					<span>{shown.artists.join(", ")}</span>
					<span>{started && current ? label : t("music.featured")}</span>
				</p>
			</div>
			<ul className={styles.list}>
				{releases.map((release) => {
					const active = started && release === current;

					return (
						<li key={release.slug}>
							<button
								type="button"
								data-on={active || (!started && release === featured)}
								aria-current={active || undefined}
								onClick={() =>
									active && status !== "loading"
										? toggle()
										: playTrack(release.spotify)
								}
							>
								<span className="sr-only">
									{active && status === "playing" ? t("player.pause") : t("player.play")}{" "}
								</span>
								<b>{release.title}</b>
								<span className={styles.artists}>{release.artists.join(", ")}</span>
								{active && <span className={styles.state}>{label}</span>}
								{!started && release === featured && (
									<span className={`${styles.state} ${styles.small}`}>
										{t("music.featured")}
									</span>
								)}
							</button>
						</li>
					);
				})}
			</ul>
		</>
	);
}
