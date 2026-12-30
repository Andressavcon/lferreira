"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { featured, useTrack } from "@/components/player/useTrack";
import { releases, trackUrl, type Release } from "@/content/releases";
import styles from "./TrackRows.module.css";

const SYMBOL = "/img/logo/lferreira-a.svg";

const platforms = (release: Release) =>
	[
		["Spotify", trackUrl(release)],
		["Apple Music", release.links?.apple],
		["YouTube", release.links?.youtube],
		["Deezer", release.links?.deezer],
	].filter((platform): platform is [string, string] => !!platform[1]);

export default function TrackRows() {
	const t = useTranslations("music");
	const { current, label, playing, press } = useTrack();

	return (
		<ul className={styles.rows}>
			{releases.map((release, index) => {
				const active = release === current;
				const pausing = active && playing;

				return (
					<li key={release.slug} data-on={active || (!current && release === featured)}>
						<button
							type="button"
							aria-current={active || undefined}
							aria-label={t(pausing ? "pause" : "play", { title: release.title })}
							onClick={() => press(release)}
							className={styles.play}
						>
							<Image
								src={release.cover ?? SYMBOL}
								alt=""
								width={300}
								height={300}
								sizes="(max-width: 899px) 24vw, 230px"
								priority={index === 0}
								className={release.cover ? undefined : styles.symbol}
							/>
							<svg viewBox="0 0 20 20" aria-hidden="true">
								<path d={pausing ? "M4 2h4v16H4zM12 2h4v16h-4z" : "M5 2v16l13-8z"} />
							</svg>
						</button>
						<div className={styles.info}>
							<h2>{release.title}</h2>
							<p className={styles.artists}>
								{release.artists.join(", ")}
								{active && <span role="status">{label}</span>}
								{!current && release === featured && <span>{t("featured")}</span>}
							</p>
							{release.description && <p>{t(`descriptions.${release.description}`)}</p>}
						</div>
						<ul className={styles.links}>
							{platforms(release).map(([name, href]) => (
								<li key={name}>
									<a href={href} target="_blank" rel="noopener noreferrer">
										{name}
										<span className="sr-only">: {release.title}</span>
									</a>
								</li>
							))}
						</ul>
					</li>
				);
			})}
		</ul>
	);
}
