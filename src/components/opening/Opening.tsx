"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { usePlayer } from "@/components/player/PlayerProvider";
import type { Renderer } from "./renderer";
import { createQualityGuard } from "./quality";
import styles from "./Opening.module.css";

const REDUCED = "(prefers-reduced-motion: reduce)";
const CROWD = "/media/travessia.jpg";

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (from: number, to: number, x: number) => {
	const t = clamp((x - from) / (to - from));
	return t * t * (3 - 2 * t);
};

const STILL = {
	uTime: 0,
	uIntro: 1,
	uFold: 0,
	uFade: 0,
	uTunnel: 0,
	uHole: 0.115,
	uOpen: 0,
	uBeat: 0,
	uEnergy: 0,
	uTravel: 0,
	uPush: 0,
	pointer: [-999, -999] as [number, number],
};

function subscribeReduced(onChange: () => void) {
	const query = matchMedia(REDUCED);
	query.addEventListener("change", onChange);
	return () => query.removeEventListener("change", onChange);
}

/** `blur` vem do servidor para o JSON de mídia não ir para o navegador. */
export default function Opening({ blur }: { blur: string }) {
	const t = useTranslations("opening");
	const { signal, setCrossed } = usePlayer();
	const stage = useRef<HTMLElement>(null);
	const host = useRef<HTMLDivElement>(null);
	const crowd = useRef<HTMLDivElement>(null);
	const stats = useRef<HTMLParagraphElement>(null);
	const reduced = useSyncExternalStore(
		subscribeReduced,
		() => matchMedia(REDUCED).matches,
		() => false
	);

	useEffect(() => {
		const stageEl = stage.current!;
		const hostEl = host.current!;
		const crowdEl = crowd.current!;
		const showStats = new URLSearchParams(location.search).has("fps");
		if (stats.current) stats.current.hidden = !showStats;

		let renderer: Renderer | null = null;
		let cancelled = false;
		let raf = 0;
		let visible = true;
		let crossed = false;
		const cleanups: (() => void)[] = [];

		const cross = (value: boolean) => {
			if (value === crossed) return;
			crossed = value;
			setCrossed(value);
		};

		// Sem o canvas não há túnel: a página vira logo e foto, um abaixo do outro.
		const flow = (mode: "still" | "fallback") => {
			stageEl.dataset.mode = mode;
			crowdEl.style.visibility = "";
			crowdEl.style.transform = "";
			const observer = new IntersectionObserver(
				([entry]) => cross(entry.isIntersecting || entry.boundingClientRect.top < 0),
				{ threshold: 0.3 }
			);
			observer.observe(crowdEl);
			cleanups.push(() => observer.disconnect());
		};

		const animate = (gl: Renderer) => {
			const guard = createQualityGuard(gl.setQuality);
			const pointer = { x: -999, y: -999, toX: -999, toY: -999, push: 0, over: false };
			let time = 0;
			let travel = 0;
			let energy = 0;
			let start = 0;
			let last = 0;

			const frame = (now: number) => {
				raf = requestAnimationFrame(frame);
				const elapsed = last ? (now - last) / 1000 : 0;
				const dt = Math.min(0.05, elapsed);
				last = now;
				start ||= now;

				const box = stageEl.getBoundingClientRect();
				const p = clamp(-box.top / (box.height - window.innerHeight));
				const fly = smooth(0.68, 0.95, p);
				const drawing = p < 0.965;

				crowdEl.style.visibility = p > 0.64 ? "visible" : "hidden";
				crowdEl.style.transform = `scale(${1.3 - 0.3 * fly})`;
				gl.canvas.style.visibility = drawing ? "visible" : "hidden";
				cross(p > 0.7);
				if (!drawing) return;

				const { playing, position, at, bpm } = signal.current;
				energy += ((playing ? 0.45 : 0) - energy) * 0.05;
				const beat =
					playing && bpm
						? (1 - ((((position + now - at) * bpm) / 60000) % 1)) ** 3
						: 0;

				pointer.x += (pointer.toX - pointer.x) * 0.12;
				pointer.y += (pointer.toY - pointer.y) * 0.12;
				pointer.push += ((pointer.over ? 1 : 0) - pointer.push) * 0.08;

				// Parte do repouso, no lugar do SVG, e ganha velocidade.
				time += dt * smooth(600, 2600, now - start) * (1 + energy * 1.2);
				travel += dt * (0.13 + energy * 0.5);

				gl.resize();
				gl.draw({
					uTime: time,
					uIntro: 1,
					uFold: smooth(0.06, 0.3, p),
					uFade: smooth(0.24, 0.38, p),
					uTunnel: smooth(0.33, 0.44, p),
					uHole: 0.115 * 18 ** fly,
					uOpen: smooth(0.66, 0.7, p),
					uBeat: beat,
					uEnergy: energy,
					uTravel: travel,
					uPush: pointer.push,
					pointer: [pointer.x, pointer.y],
				});

				guard.tick(elapsed);
				if (showStats && stats.current) {
					const { fps, quality } = guard.read();
					stats.current.textContent = `${fps} fps, qualidade ${Math.round(quality * 100)}%`;
				}
			};

			const update = () => {
				const run = visible && !document.hidden;
				if (run && !raf) {
					last = 0;
					raf = requestAnimationFrame(frame);
				} else if (!run && raf) {
					cancelAnimationFrame(raf);
					raf = 0;
				}
			};

			const observer = new IntersectionObserver(([entry]) => {
				visible = entry.isIntersecting;
				update();
			});
			observer.observe(stageEl);
			document.addEventListener("visibilitychange", update);

			const move = (event: PointerEvent) => {
				if (event.pointerType !== "mouse") return;
				if (!pointer.over) {
					pointer.x = event.clientX;
					pointer.y = event.clientY;
				}
				pointer.toX = event.clientX;
				pointer.toY = event.clientY;
				pointer.over = true;
			};
			const leave = () => {
				pointer.over = false;
			};
			window.addEventListener("pointermove", move, { passive: true });
			document.documentElement.addEventListener("mouseleave", leave);

			cleanups.push(() => {
				observer.disconnect();
				document.removeEventListener("visibilitychange", update);
				window.removeEventListener("pointermove", move);
				document.documentElement.removeEventListener("mouseleave", leave);
			});
			update();
		};

		if (reduced) flow("still");
		else delete stageEl.dataset.mode;

		import("./renderer")
			.then(({ createRenderer }) => createRenderer(hostEl))
			.then((created) => {
				if (cancelled) return created?.dispose();
				if (!created) {
					if (!reduced) flow("fallback");
					return;
				}
				renderer = created;
				hostEl.appendChild(created.canvas);
				created.canvas.addEventListener("webglcontextlost", () => {
					if (cancelled) return;
					cancelAnimationFrame(raf);
					raf = 0;
					cleanups.splice(0).forEach((run) => run());
					created.canvas.remove();
					flow("fallback");
				});

				if (!reduced) return animate(created);

				const still = new ResizeObserver(() => {
					created.resize();
					created.draw(STILL);
				});
				still.observe(hostEl);
				cleanups.push(() => still.disconnect());
			})
			.catch(() => {
				if (!cancelled) flow("fallback");
			});

		return () => {
			cancelled = true;
			cancelAnimationFrame(raf);
			cleanups.forEach((run) => run());
			renderer?.dispose();
			setCrossed(false);
		};
	}, [reduced, setCrossed, signal]);

	return (
		<section ref={stage} className={styles.stage} data-opening>
			<div className={styles.pin}>
				<h1 className="sr-only">LFERREIRA</h1>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img
					src="/img/logo/lferreira.svg"
					alt=""
					width={1043}
					height={147}
					fetchPriority="high"
					className={styles.logo}
				/>
				<div ref={crowd} className={styles.crowd}>
					<Image
						src={CROWD}
						alt={t("crowd")}
						fill
						sizes="100vw"
						className="object-cover"
						placeholder="blur"
						blurDataURL={blur}
					/>
				</div>
				<div ref={host} className={styles.canvas} aria-hidden="true" />
			</div>
			<p ref={stats} className={styles.stats} hidden />
		</section>
	);
}
