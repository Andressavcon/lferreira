"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { artist } from "@/content/artist";
import { FEATURED_SLUG, releases } from "@/content/releases";
import { useMedia } from "@/lib/motion";
import { usePlayer } from "./PlayerProvider";
import { findRelease, loadApi, uriToUrl } from "./spotify";
import { useTuck } from "./useTuck";
import styles from "./Player.module.css";

const SYMBOL = "/img/logo/lferreira-a.svg";
const RING_LETTERS = 44;
const API_DELAY = 3000;
const SCROLL_TO_COLLAPSE = 120;

const featured = releases.find(({ slug }) => slug === FEATURED_SLUG);
const preload = () => void loadApi().catch(() => {});

const Icon = ({ d }: { d: string }) => (
	<svg viewBox="0 0 20 20" aria-hidden="true">
		<path d={d} />
	</svg>
);

const PLAY = "M5 2v16l13-8z";
const PAUSE = "M4 3h4v14H4zM12 3h4v14h-4z";
const PREVIOUS = "M3 3h3v14H3zM17 3v14L7 10z";
const NEXT = "M14 3h3v14h-3zM3 3v14l10-7z";

export default function PlayerDisc() {
	const t = useTranslations("player");
	const { status, playingUri, neutral, embedHost, toggle, skip } = usePlayer();
	const [cardOpen, setCardOpen] = useState(true);
	const [expanded, setExpanded] = useState(true);
	const player = useRef<HTMLDivElement>(null);
	const disc = useRef<HTMLButtonElement>(null);
	const capsule = useRef<HTMLDivElement>(null);
	const { tucked, crowded } = useTuck(player, disc, capsule);

	const started = status !== "idle";
	// Sem mouse, o primeiro toque no disco recolhido só traz os controles de volta.
	const touch = useMedia("(hover: none)");
	const opensFirst = touch && started && tucked && !expanded;
	const spinning = status === "playing";
	const release = findRelease(playingUri);
	const cover = neutral ? undefined : playingUri ? release?.cover : featured?.cover;
	const title = release?.title ?? artist.name;
	const detail = {
		idle: t("listen"),
		loading: t("loading"),
		playing: release?.artists.join(", ") ?? t("onSpotify"),
		paused: release?.artists.join(", ") ?? t("onSpotify"),
		blocked: t("blocked"),
		error: t("error"),
	}[status];
	const spotifyUrl = playingUri ? uriToUrl(playingUri) : artist.links.spotify;

	const text = (release ? `${title} • ${artist.name} • ` : `${artist.name} • `).toUpperCase();
	const ring = text.repeat(Math.max(1, Math.round(RING_LETTERS / text.length)));

	// O script do Spotify espera a página terminar, para não atrasar a abertura.
	useEffect(() => {
		let timer: ReturnType<typeof setTimeout>;
		const schedule = () => {
			timer = setTimeout(preload, API_DELAY);
		};
		if (document.readyState === "complete") schedule();
		else window.addEventListener("load", schedule, { once: true });

		return () => {
			clearTimeout(timer);
			window.removeEventListener("load", schedule);
		};
	}, []);

	// Rolar a página recolhe a cápsula e o cartão. A música segue.
	useEffect(() => {
		if (!started || status === "blocked" || (!expanded && !cardOpen)) return;

		const from = window.scrollY;
		const onScroll = () => {
			if (Math.abs(window.scrollY - from) < SCROLL_TO_COLLAPSE) return;
			setExpanded(false);
			setCardOpen(false);
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, [cardOpen, expanded, started, status]);

	const spotifyLink = (
		<a
			href={spotifyUrl}
			target="_blank"
			rel="noopener noreferrer"
			className={styles.spotify}
		>
			{t("openSpotify")}
		</a>
	);

	return (
		<>
			<div aria-hidden="true" className={styles.room} />
			<div
				ref={player}
				role="region"
				aria-label={t("region")}
				className={styles.player}
				data-started={started}
				data-expanded={expanded || status === "blocked" || status === "error"}
				data-tucked={tucked}
				data-crowded={crowded}
			>
				{/* O iframe fica sempre montado: recolher só esconde o cartão. */}
				<div
					id="player-card"
					className={styles.card}
					data-open={started && status !== "error" && cardOpen}
				>
					<div className={styles.cardBar}>
						{spotifyLink}
						<button type="button" onClick={() => setCardOpen(false)}>
							{t("collapse")}
						</button>
					</div>
					<div ref={embedHost} className={styles.embed} />
				</div>

				<button
					ref={disc}
					type="button"
					className={styles.disc}
					onClick={() => {
						if (opensFirst) return setExpanded(true);
						if (!started) setExpanded(true);
						toggle();
					}}
					onPointerEnter={preload}
					aria-label={opensFirst ? t("more") : spinning ? t("pause") : t("play")}
					aria-busy={status === "loading"}
				>
					<svg
						className={styles.ring}
						data-spinning={spinning}
						viewBox="0 0 132 132"
						aria-hidden="true"
					>
						<path
							id="player-arc"
							fill="none"
							d="M66 66m-50 0a50 50 0 1 1 100 0a50 50 0 1 1-100 0"
						/>
						<text>
							<textPath href="#player-arc" textLength="308">
								{ring}
							</textPath>
						</text>
					</svg>
					<Image
						// Sem a key, a imagem antiga fica com o tamanho da nova enquanto carrega.
						key={cover ?? SYMBOL}
						src={cover ?? SYMBOL}
						alt=""
						width={96}
						height={96}
						className={cover ? styles.cover : styles.symbol}
						data-spinning={spinning}
					/>
					<span className={styles.icon}>
						<Icon d={spinning ? PAUSE : PLAY} />
					</span>
				</button>

				<button
					type="button"
					className={styles.more}
					aria-expanded={expanded}
					aria-label={expanded ? t("less") : t("more")}
					onClick={() => setExpanded(!expanded)}
				>
					<Icon d={expanded ? "M7 3l7 7-7 7z" : "M13 3l-7 7 7 7z"} />
				</button>

				<div ref={capsule} className={styles.capsule}>
					<button
						type="button"
						className={styles.name}
						disabled={!started || status === "error"}
						aria-expanded={started ? cardOpen : undefined}
						aria-controls="player-card"
						onClick={() => setCardOpen(!cardOpen)}
					>
						<b>{title}</b>
						<span role="status">{detail}</span>
					</button>
					<button type="button" aria-label={t("previous")} onClick={() => skip(-1)}>
						<Icon d={PREVIOUS} />
					</button>
					<button type="button" aria-label={t("next")} onClick={() => skip(1)}>
						<Icon d={NEXT} />
					</button>
					{spotifyLink}
				</div>
			</div>
		</>
	);
}
