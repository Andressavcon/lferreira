"use client";

import { useRef } from "react";
import { smooth, useScene } from "@/lib/motion";

interface StretchProps {
	words: string[];
	className: string;
}

/** O nome se expande de estreito para largo. Cada palavra tem a sua linha. */
export default function Stretch({ words, className }: StretchProps) {
	const root = useRef<HTMLHeadingElement>(null);

	useScene(root, (box, view) => {
		const open = smooth(0, 1, (view.height - box.top) / (view.height * 0.62));
		root.current!.style.fontStretch = `${62 + 63 * open}%`;
	});

	return (
		<h2 ref={root} className={className}>
			{words.map((word) => (
				<span key={word}>{word} </span>
			))}
		</h2>
	);
}
