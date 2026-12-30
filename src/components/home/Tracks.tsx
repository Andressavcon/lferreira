"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { featured, useTrack } from "@/components/player/useTrack";
import { releases } from "@/content/releases";
import styles from "./Music.module.css";

const SYMBOL = "/img/logo/lferreira-a.svg";

export default function Tracks() {
	const t = useTranslations();
	const { started, current, label, playing, press } = useTrack();
	const shown = current ?? featured;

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
					<span>{current ? label : t("music.featured")}</span>
				</p>
			</div>
			<ul className={styles.list}>
				{releases.map((release) => {
					const active = release === current;

					return (
						<li key={release.slug}>
							<button
								type="button"
								data-on={active || (!started && release === featured)}
								aria-current={active || undefined}
								onClick={() => press(release)}
							>
								<span className="sr-only">
									{active && playing ? t("player.pause") : t("player.play")}{" "}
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
