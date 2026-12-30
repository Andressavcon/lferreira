"use client";

import {
	createContext,
	useCallback,
	useContext,
	useMemo,
	useRef,
	useState,
	type RefObject,
} from "react";
import { releases } from "@/content/releases";
import { usePathname } from "@/navigation";
import PlayerDisc from "./PlayerDisc";
import {
	ARTIST_URI,
	findRelease,
	loadApi,
	trackUri,
	type Controller,
	type PlaybackData,
} from "./spotify";

/** blocked: a faixa está pronta, mas o navegador exige mais um toque. */
export type PlayerStatus =
	| "idle"
	| "loading"
	| "playing"
	| "paused"
	| "blocked"
	| "error";

/** Lido a cada quadro pelo túnel, por isso não passa pelo estado do React. */
export interface PlayerSignal {
	playing: boolean;
	position: number;
	at: number;
	bpm?: number;
}

interface PlayerContextValue {
	status: PlayerStatus;
	/** O que toca agora, segundo o Spotify. */
	playingUri: string | null;
	/** A última coisa pedida. Vale enquanto o Spotify ainda carrega. */
	requestedUri: string | null;
	/** O disco fica neutro enquanto a travessia da abertura não acontece. */
	neutral: boolean;
	signal: RefObject<PlayerSignal>;
	embedHost: RefObject<HTMLDivElement | null>;
	setCrossed: (crossed: boolean) => void;
	playTrack: (spotifyId: string) => void;
	toggle: () => void;
	/** Para a música, por exemplo, ao abrir um vídeo. */
	pause: () => void;
	skip: (step: 1 | -1) => void;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function usePlayer() {
	const value = useContext(PlayerContext);
	if (!value) throw new Error("usePlayer precisa do PlayerProvider");
	return value;
}

/** Página com a abertura. */
const OPENING_PAGE = "/";
const BLOCKED_AFTER = 6000;
/** Tempo para o embed responder antes de mostrar o link do Spotify. */
const READY_AFTER = 12000;
const END_MARGIN = 250;

export function PlayerProvider({ children }: { children: React.ReactNode }) {
	const pathname = usePathname();
	const [status, setStatus] = useState<PlayerStatus>("idle");
	const [playingUri, setPlayingUri] = useState<string | null>(null);
	const [requestedUri, setRequestedUri] = useState<string | null>(null);
	const [crossed, setCrossed] = useState(false);

	const embedHost = useRef<HTMLDivElement>(null);
	const controller = useRef<Controller | null>(null);
	const creating = useRef(false);
	const requested = useRef<string | null>(null);
	/** Pediram pausa antes de o embed ficar pronto. */
	const hold = useRef(false);
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
	const last = useRef({ uri: "", position: 0 });
	const signal = useRef<PlayerSignal>({ playing: false, position: 0, at: 0 });

	const waitForSound = useCallback(() => {
		setStatus("loading");
		clearTimeout(timer.current);
		timer.current = setTimeout(() => setStatus("blocked"), BLOCKED_AFTER);
	}, []);

	const loadAndPlay = useCallback(
		(uri: string) => {
			requested.current = uri;
			setRequestedUri(uri);
			last.current = { uri: "", position: 0 };
			waitForSound();
			controller.current?.loadEntity(uri);
			controller.current?.play();
		},
		[waitForSound]
	);

	const handleUpdate = useCallback(
		({ playingURI, isPaused, isBuffering, duration, position }: PlaybackData) => {
			if (!playingURI) return;
			setPlayingUri(playingURI);

			const before = last.current;
			const sameTrack = before.uri === playingURI;
			last.current = { uri: playingURI, position };
			const moving = !isPaused && !isBuffering && position > 0;

			signal.current = {
				playing: moving || (signal.current.playing && !isPaused),
				position,
				at: performance.now(),
				bpm: findRelease(playingURI)?.bpm,
			};

			// Uma faixa da lista terminou: volta para as músicas do artista.
			// O embed do artista já avança sozinho.
			const atEnd = duration > 0 && position >= duration - END_MARGIN;
			const rewound =
				isPaused && position === 0 && before.position > duration - 2500;
			if (
				requested.current !== ARTIST_URI &&
				sameTrack &&
				duration > 0 &&
				(atEnd || rewound)
			) {
				loadAndPlay(ARTIST_URI);
				return;
			}

			if (moving) {
				clearTimeout(timer.current);
				setStatus("playing");
			} else if (isPaused && position > 0) {
				clearTimeout(timer.current);
				setStatus("paused");
			}
		},
		[loadAndPlay]
	);

	const request = useCallback(
		async (uri: string) => {
			hold.current = false;
			if (controller.current) return loadAndPlay(uri);

			requested.current = uri;
			setRequestedUri(uri);
			setStatus("loading");
			if (creating.current) return;
			creating.current = true;

			try {
				const api = await loadApi();
				if (!embedHost.current) throw new Error("Sem lugar para o embed");
				// A API troca este elemento pelo iframe, então ele fica fora do React.
				const slot = document.createElement("div");
				embedHost.current.replaceChildren(slot);

				const first = requested.current;
				timer.current = setTimeout(() => {
					creating.current = false;
					setStatus("error");
				}, READY_AFTER);
				api.createController(
					slot,
					{ uri: first, width: "100%", height: "100%" },
					(created) => {
						let started = false;
						created.addListener("playback_update", ({ data }) => handleUpdate(data));
						created.addListener("ready", () => {
							if (started) return;
							started = true;
							controller.current = created;
							if (hold.current) {
								clearTimeout(timer.current);
								setStatus("blocked");
								return;
							}
							if (requested.current && requested.current !== first) {
								loadAndPlay(requested.current);
							} else {
								waitForSound();
								created.play();
							}
						});
					}
				);
			} catch {
				creating.current = false;
				setStatus("error");
			}
		},
		[handleUpdate, loadAndPlay, waitForSound]
	);

	const playTrack = useCallback((id: string) => void request(trackUri(id)), [request]);

	const toggle = useCallback(() => {
		if (status === "idle") void request(ARTIST_URI);
		else if (status === "error") void request(requested.current ?? ARTIST_URI);
		else if (status === "playing") controller.current?.pause();
		else if (status === "paused") controller.current?.resume();
		else if (status === "blocked") {
			waitForSound();
			controller.current?.play();
		}
	}, [request, status, waitForSound]);

	const pause = useCallback(() => {
		hold.current = true;
		controller.current?.pause();
	}, []);

	const skip = useCallback(
		(step: 1 | -1) => {
			// Enquanto carrega, conta a partir do que foi pedido, não do que tocava.
			const from = status === "loading" ? requested.current : playingUri;
			const release = findRelease(from);
			const total = releases.length;
			const index = release
				? (releases.indexOf(release) + step + total) % total
				: step === 1
					? 0
					: total - 1;
			playTrack(releases[index].spotify);
		},
		[playTrack, playingUri, status]
	);

	const isOpening = pathname === OPENING_PAGE;
	const neutral = isOpening && !crossed;
	const value = useMemo(
		() => ({
			status,
			playingUri,
			requestedUri,
			neutral,
			signal,
			embedHost,
			setCrossed,
			playTrack,
			toggle,
			pause,
			skip,
		}),
		[status, playingUri, requestedUri, neutral, playTrack, toggle, pause, skip]
	);

	return (
		<PlayerContext.Provider value={value}>
			{children}
			<PlayerDisc />
		</PlayerContext.Provider>
	);
}
