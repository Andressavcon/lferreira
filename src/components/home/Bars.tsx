"use client";

import { useRef } from "react";
import { clamp, smooth, useScene } from "@/lib/motion";
import styles from "./Bars.module.css";

const COUNT = 13;

/** Na pista para Vídeos: linhas claras engrossam até virar o fundo claro. */
export default function Bars() {
	const root = useRef<HTMLDivElement>(null);

	useScene(root, (box, view) => {
		const progress = clamp((view.height - box.top) / (box.height + view.height * 0.42));
		root.current!.querySelectorAll("i").forEach((bar, index) => {
			const delay = (1 - index / (COUNT - 1)) * 1.1;
			bar.style.transform = `scaleY(${smooth(0, 1, progress * 2.1 - delay)})`;
		});
	});

	return (
		<div ref={root} className={styles.bars} aria-hidden="true">
			{Array.from({ length: COUNT }, (_, index) => (
				<i key={index} />
			))}
			<span data-tone="light" className={styles.tone} />
		</div>
	);
}
