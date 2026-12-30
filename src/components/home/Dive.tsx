"use client";

import { useRef } from "react";
import { clamp, smooth, useScene } from "@/lib/motion";
import styles from "./Dive.module.css";

/** Desenho de public/img/logo/lferreira-a.svg, sem o traço solto do canto. */
const SYMBOL =
	"M61.3 17.2C56.3 27.7 40.1 60.5 25.6 90.1 11.2 119.7-.4 144.1 0 144.5c.8.8 136.8-14 139.9-15.2 1.8-.8 1.6-2.2-3.1-12.2-4.9-11-5.2-11.4-9.5-11.1-2.4.1-22 2.1-43.4 4.5-21.5 2.3-39.4 3.9-39.9 3.4-1-.8 26.2-56.8 27.6-56.8.4 0 5.3 9.7 10.9 21.4l10.3 21.4 9.7-1C120.1 97.2 120.9 102.5 95.7 50.4 83.6 25.1 72.9 2.9 72.1 1.2 70.9-1.7 70-.4 61.3 17.2z";
const CENTER = { x: 70.5, y: 73 };
/** Um ponto dentro do traço, para o mergulho terminar em preto cheio. */
const TARGET = { x: 40, y: 90 };

/** Loja para Sobre: o símbolo do A cresce até a tela ficar preta. */
export default function Dive() {
	const root = useRef<HTMLDivElement>(null);
	const shape = useRef<SVGPathElement>(null);

	useScene(root, (box, view) => {
		const pin = root.current!.firstElementChild!.clientHeight;
		const progress = clamp(-box.top / (box.height - pin));
		const grow = smooth(0, 0.8, progress);
		const aim = smooth(0, 0.5, progress);
		const scale = ((Math.min(view.width, pin) * 0.42) / 146) * 95 ** (grow * grow);
		const x = CENTER.x + (TARGET.x - CENTER.x) * aim;
		const y = CENTER.y + (TARGET.y - CENTER.y) * aim;

		shape.current!.style.transform =
			`translate(${view.width / 2}px, ${pin / 2}px) rotate(${-24 * grow}deg) scale(${scale}) translate(${-x}px, ${-y}px)`;
	});

	return (
		<div ref={root} data-tone="light" className={styles.dive} aria-hidden="true">
			<div>
				<svg>
					<path ref={shape} d={SYMBOL} />
				</svg>
			</div>
			<span data-tone="dark" className={styles.tone} />
		</div>
	);
}
