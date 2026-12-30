"use client";

import { releases } from "@/content/releases";
import { usePlayer } from "./PlayerProvider";
import { trackUri } from "./spotify";

/** Lista mínima para testar o player. A seção definitiva entra na Fase 3. */
export default function TrackList() {
	const { playTrack, playingUri } = usePlayer();

	return (
		<ol className="mt-8">
			{releases.map(({ slug, title, artists, spotify }) => (
				<li key={slug} className="border-t border-paper/15">
					<button
						type="button"
						aria-current={playingUri === trackUri(spotify) || undefined}
						onClick={() => playTrack(spotify)}
						className="w-full py-4 text-left aria-[current]:underline"
					>
						<b className="block text-2xl">{title}</b>
						<span className="text-mid">{artists.join(", ")}</span>
					</button>
				</li>
			))}
		</ol>
	);
}
