"use client";

import {
	createContext,
	useCallback,
	useContext,
	useMemo,
	useRef,
	useState,
} from "react";

export interface PlaybackData {
	playingURI?: string;
	isPaused: boolean;
	isBuffering: boolean;
	duration: number;
	position: number;
}

interface Controller {
	loadEntity: (uri: string) => void;
	play: () => void;
	pause: () => void;
	resume: () => void;
	togglePlay: () => void;
	addListener: (event: string, cb: (e: { data: PlaybackData }) => void) => void;
}

interface IFrameAPI {
	createController: (
		element: HTMLElement,
		options: { uri: string; width?: string | number; height?: string | number },
		callback: (controller: Controller) => void
	) => void;
}

declare global {
	interface Window {
		onSpotifyIframeApiReady?: (api: IFrameAPI) => void;
	}
}

const API_URL = "https://open.spotify.com/embed/iframe-api/v1";

let apiPromise: Promise<IFrameAPI> | null = null;

function loadApi() {
	apiPromise ??= new Promise<IFrameAPI>((resolve, reject) => {
		window.onSpotifyIframeApiReady = resolve;
		const script = document.createElement("script");
		script.src = API_URL;
		script.async = true;
		script.onerror = () => {
			apiPromise = null;
			script.remove();
			reject(new Error("A iFrame API não carregou"));
		};
		document.body.appendChild(script);
	});

	return apiPromise;
}

interface SpotifyContextValue {
	ready: boolean;
	playback: PlaybackData | null;
	log: string[];
	/** Cria o embed com esta URI. Chamar de novo não recria. */
	open: (uri: string) => void;
	load: (uri: string, autoplay?: boolean) => void;
	toggle: () => void;
	/** Quando a entidade atual terminar, carrega e toca esta. */
	setNext: (uri: string | null) => void;
}

const SpotifyContext = createContext<SpotifyContextValue | null>(null);

export function useSpotify() {
	const value = useContext(SpotifyContext);
	if (!value) throw new Error("useSpotify precisa do SpotifyProvider");
	return value;
}

export function SpotifyProvider({ children }: { children: React.ReactNode }) {
	const host = useRef<HTMLDivElement>(null);
	const controller = useRef<Controller | null>(null);
	const opening = useRef(false);
	const next = useRef<string | null>(null);
	const reachedEnd = useRef(false);
	const [ready, setReady] = useState(false);
	const [playback, setPlayback] = useState<PlaybackData | null>(null);
	const [log, setLog] = useState<string[]>([]);

	const write = useCallback((text: string) => {
		const time = (performance.now() / 1000).toFixed(1);
		setLog((lines) => [...lines, `${time}s ${text}`].slice(-400));
	}, []);

	const load = useCallback(
		(uri: string, autoplay = true) => {
			if (!controller.current) return;
			reachedEnd.current = false;
			write(`loadEntity ${uri}`);
			controller.current.loadEntity(uri);
			if (autoplay) controller.current.play();
		},
		[write]
	);

	const open = useCallback(
		async (uri: string) => {
			if (opening.current || !host.current) return;
			opening.current = true;

			try {
				const api = await loadApi();
				write("API pronta");
				// A API troca este elemento pelo iframe, então ele fica fora do React.
				const slot = document.createElement("div");
				host.current.appendChild(slot);

				api.createController(slot, { uri, width: "100%", height: 352 }, (c) => {
					controller.current = c;
					c.addListener("ready", () => {
						write("evento ready");
						setReady(true);
					});
					c.addListener("playback_started", ({ data }) =>
						write(`playback_started ${JSON.stringify(data)}`)
					);
					c.addListener("playback_update", ({ data }) => {
						setPlayback(data);
						write(`playback_update ${JSON.stringify(data)}`);

						const ended =
							data.duration > 0 && data.position >= data.duration - 250;
						if (ended && !reachedEnd.current) {
							reachedEnd.current = true;
							write("fim detectado");
							const uriNext = next.current;
							next.current = null;
							if (uriNext) load(uriNext);
						}
					});
				});
			} catch (error) {
				opening.current = false;
				write(`ERRO ${(error as Error).message}`);
			}
		},
		[load, write]
	);

	const toggle = useCallback(() => controller.current?.togglePlay(), []);
	const setNext = useCallback((uri: string | null) => {
		next.current = uri;
	}, []);

	const value = useMemo(
		() => ({ ready, playback, log, open, load, toggle, setNext }),
		[ready, playback, log, open, load, toggle, setNext]
	);

	return (
		<SpotifyContext.Provider value={value}>
			{children}
			<div
				ref={host}
				id="spotify-embed"
				className="fixed bottom-4 right-4 z-40 w-80 max-w-[calc(100vw-2rem)]"
			/>
		</SpotifyContext.Provider>
	);
}
