import { artist } from "@/content/artist";
import { releases } from "@/content/releases";

export interface PlaybackData {
	playingURI: string;
	isPaused: boolean;
	isBuffering: boolean;
	duration: number;
	position: number;
}

export interface Controller {
	loadEntity: (uri: string) => void;
	play: () => void;
	pause: () => void;
	resume: () => void;
	addListener: (event: string, listener: (e: { data: PlaybackData }) => void) => void;
}

interface IFrameAPI {
	createController: (
		element: HTMLElement,
		options: { uri: string; width: string; height: string },
		callback: (controller: Controller) => void
	) => void;
}

declare global {
	interface Window {
		onSpotifyIframeApiReady?: (api: IFrameAPI) => void;
	}
}

const API_URL = "https://open.spotify.com/embed/iframe-api/v1";
const TIMEOUT = 10000;

let api: Promise<IFrameAPI> | null = null;

/** Carrega a iFrame API uma vez. Se falhar, a próxima chamada tenta de novo. */
export function loadApi() {
	api ??= new Promise<IFrameAPI>((resolve, reject) => {
		const script = document.createElement("script");
		const fail = () => {
			api = null;
			script.remove();
			reject(new Error("A iFrame API do Spotify não carregou"));
		};
		const timer = setTimeout(fail, TIMEOUT);
		window.onSpotifyIframeApiReady = (loaded) => {
			clearTimeout(timer);
			resolve(loaded);
		};
		script.src = API_URL;
		script.async = true;
		script.onerror = () => {
			clearTimeout(timer);
			fail();
		};
		document.body.appendChild(script);
	});

	return api;
}

export const ARTIST_URI = `spotify:artist:${artist.links.spotify.split("/").pop()}`;

export const trackUri = (id: string) => `spotify:track:${id}`;

export const findRelease = (uri: string | null) =>
	releases.find(({ spotify }) => trackUri(spotify) === uri);

/** spotify:track:abc vira https://open.spotify.com/track/abc */
export const uriToUrl = (uri: string) =>
	`https://open.spotify.com/${uri.split(":").slice(1).join("/")}`;
