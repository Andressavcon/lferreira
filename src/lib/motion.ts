"use client";

import { useEffect, useRef, useSyncExternalStore, type RefObject } from "react";

const REDUCED = "(prefers-reduced-motion: reduce)";

export const clamp = (x: number) => Math.max(0, Math.min(1, x));

export const smooth = (from: number, to: number, x: number) => {
	const t = clamp((x - from) / (to - from));
	return t * t * (3 - 2 * t);
};

export const useMedia = (query: string) =>
	useSyncExternalStore(
		(onChange) => {
			const media = matchMedia(query);
			media.addEventListener("change", onChange);
			return () => media.removeEventListener("change", onChange);
		},
		() => matchMedia(query).matches,
		() => false
	);

export const useReducedMotion = () => useMedia(REDUCED);

const listeners = new Set<() => void>();
let queued = 0;

const flush = () => {
	queued = 0;
	listeners.forEach((run) => run());
};
const schedule = () => {
	queued ||= requestAnimationFrame(flush);
};

/** Chama `run` no máximo uma vez por quadro enquanto a página rola ou muda de tamanho. */
export function onScrollFrame(run: () => void) {
	if (!listeners.size) {
		window.addEventListener("scroll", schedule, { passive: true });
		window.addEventListener("resize", schedule);
	}
	listeners.add(run);
	schedule();

	return () => {
		listeners.delete(run);
		if (listeners.size) return;
		window.removeEventListener("scroll", schedule);
		window.removeEventListener("resize", schedule);
	};
}

export interface View {
	width: number;
	height: number;
}

/**
 * Liga uma transição à rolagem nativa. Só calcula com o elemento perto da tela
 * e não roda com prefers-reduced-motion.
 */
export function useScene<T extends Element>(
	ref: RefObject<T | null>,
	scene: (box: DOMRect, view: View) => void
) {
	const reduced = useReducedMotion();
	const latest = useRef(scene);

	useEffect(() => {
		latest.current = scene;
	});

	useEffect(() => {
		const element = ref.current;
		if (!element || reduced) return;

		let stop: (() => void) | null = null;
		const run = () => {
			// Na troca de página, o elemento pode sair antes de a escuta parar.
			if (!element.isConnected) return;
			latest.current(element.getBoundingClientRect(), {
				width: document.documentElement.clientWidth,
				height: window.innerHeight,
			});
		};
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					run();
					stop ??= onScrollFrame(run);
				} else {
					stop?.();
					stop = null;
				}
			},
			{ rootMargin: "25% 0px" }
		);
		observer.observe(element);

		return () => {
			observer.disconnect();
			stop?.();
		};
	}, [reduced, ref]);
}
