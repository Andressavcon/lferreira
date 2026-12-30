"use client";

import { artist } from "@/content/artist";
import { FEATURED_SLUG, releases } from "@/content/releases";
import { Link } from "@/navigation";
import { useSpotify } from "./SpotifyProvider";

const ARTIST_URI = `spotify:artist:${artist.links.spotify.split("/").pop()}`;
const trackUri = (id: string) => `spotify:track:${id}`;
const featured = releases.find(({ slug }) => slug === FEATURED_SLUG)!;

const button = "min-h-11 border border-paper px-3 disabled:opacity-40";

export default function SpotifyLab() {
	const { ready, playback, log, open, load, toggle, setNext } = useSpotify();
	const current = releases.find(
		({ spotify }) => playback?.playingURI === trackUri(spotify)
	);

	return (
		<main className="mx-auto max-w-3xl px-4 pt-24 pb-96">
			<h1 className="font-title text-3xl">Teste do Spotify</h1>

			<div className="mt-6 flex flex-wrap gap-2">
				<button id="open-voyage" className={button} onClick={() => open(trackUri(featured.spotify))}>
					Abrir com Voyage
				</button>
				<button id="open-artist" className={button} onClick={() => open(ARTIST_URI)}>
					Abrir com o artista
				</button>
				<button
					id="first-play"
					className={button}
					disabled={!ready}
					onClick={() => {
						setNext(ARTIST_URI);
						load(trackUri(featured.spotify));
					}}
				>
					Primeiro play: Voyage, depois artista
				</button>
				<button
					id="load-artist"
					className={button}
					disabled={!ready}
					onClick={() => {
						setNext(null);
						load(ARTIST_URI);
					}}
				>
					Tocar o artista
				</button>
				<button id="toggle" className={button} disabled={!ready} onClick={toggle}>
					Tocar ou pausar
				</button>
			</div>

			<ul className="mt-6 flex flex-wrap gap-2">
				{releases.map((release) => (
					<li key={release.slug}>
						<button
							data-track={release.spotify}
							className={button}
							disabled={!ready}
							onClick={() => {
								setNext(ARTIST_URI);
								load(trackUri(release.spotify));
							}}
						>
							{release.title}
						</button>
					</li>
				))}
			</ul>

			<p className="mt-6">
				<Link href="/music" className="underline">
					Ir para Música sem recarregar
				</Link>
			</p>

			<p id="now" className="mt-6" aria-live="off">
				{playback
					? `${playback.isPaused ? "Pausado" : "Tocando"}: ${
							current?.title ?? playback.playingURI ?? "faixa não informada"
						}, ${Math.round(playback.position / 1000)} de ${Math.round(playback.duration / 1000)} s`
					: "Nada tocando"}
			</p>

			<pre id="log" className="mt-6 max-h-96 overflow-auto whitespace-pre-wrap text-sm">
				{log.join("\n")}
			</pre>
		</main>
	);
}
