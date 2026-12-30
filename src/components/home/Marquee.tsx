"use client";

import { useRef } from "react";
import { clamp, useScene } from "@/lib/motion";
import styles from "./Marquee.module.css";

/** Vídeos para Loja: o logo atravessa a tela na horizontal. */
export default function Marquee() {
	const root = useRef<HTMLDivElement>(null);

	useScene(root, (box, view) => {
		const progress = clamp((view.height - box.top) / (view.height + box.height));
		(root.current!.firstElementChild as HTMLElement).style.transform =
			`translateX(${10 - progress * 150}vw)`;
	});

	return (
		<div ref={root} className={styles.marquee} data-tone="light" aria-hidden="true">
			<div />
		</div>
	);
}
