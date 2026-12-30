"use client";

import { useRef } from "react";
import { clamp, smooth, useScene } from "@/lib/motion";
import styles from "./Hire.module.css";

const RINGS = 10;

interface RingsProps {
	title: string;
	/** A foto que os anéis revelam. */
	children: React.ReactNode;
}

/** Sobre para Contratar: os anéis abrem para a pista e a frase entra. */
export default function Rings({ title, children }: RingsProps) {
	const root = useRef<HTMLDivElement>(null);
	const rings = useRef<SVGSVGElement>(null);
	const photo = useRef<HTMLDivElement>(null);
	const phrase = useRef<HTMLSpanElement>(null);

	useScene(root, () => {
		// A tela fica presa no topo, então o avanço vem da seção em volta.
		const pin = root.current!;
		const { width, height } = pin.getBoundingClientRect();
		const top = pin.parentElement!.getBoundingClientRect().top;
		const progress = clamp(-top / (height * 1.7));
		const before = clamp((height - top) / height);
		const open = smooth(0.04, 0.56, progress) ** 1.6;
		const corner = Math.hypot(width, height) / 2;
		const radius = open * corner * 1.02;

		const spread = 0.35 + before * 0.65 + open * 2;
		[...rings.current!.children].forEach((ring, index) => {
			const size = radius + (12 + index * (12 + index * 4.2)) * spread;
			// Fora da tela, o anel não precisa ser redesenhado.
			(ring as SVGElement).style.display = size > corner ? "none" : "";
			if (size <= corner) ring.setAttribute("r", size.toFixed(1));
		});
		photo.current!.style.clipPath =
			radius >= corner ? "none" : `circle(${radius}px at 50% 50%)`;
		(photo.current!.firstElementChild as HTMLElement).style.transform =
			`scale(${1.28 - 0.28 * smooth(0, 0.8, progress)})`;
		phrase.current!.querySelectorAll("i").forEach((word, index) => {
			const start = 0.42 + index * 0.035;
			word.style.transform = `translateY(${(1 - smooth(start, start + 0.16, progress)) * 120}%)`;
		});
	});

	return (
		<div ref={root} className={styles.pin}>
			<svg ref={rings} className={styles.rings} aria-hidden="true">
				{Array.from({ length: RINGS }, (_, index) => (
					<circle key={index} cx="50%" cy="50%" strokeWidth={Math.max(0.6, 3.4 - index * 0.28)} />
				))}
			</svg>
			<div ref={photo} className={styles.photo}>
				{children}
			</div>
			<h2 className={styles.phrase}>
				<span className="sr-only">{title}</span>
				<span ref={phrase} aria-hidden="true">
					{title.split(" ").map((word, index) => (
						<span key={index}>
							<i>{word}</i>{" "}
						</span>
					))}
				</span>
			</h2>
		</div>
	);
}
