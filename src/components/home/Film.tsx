"use client";

import { useRef } from "react";
import { clamp, useScene } from "@/lib/motion";

/** Duas fileiras de fotos que correm em sentidos opostos com a rolagem. */
export default function Film({ children }: { children: React.ReactNode }) {
	const root = useRef<HTMLDivElement>(null);

	useScene(root, (box, view) => {
		const progress = clamp((view.height - box.top) / (view.height + box.height));
		[...root.current!.children].forEach((row, index) => {
			const room = row.scrollWidth - view.width;
			const at = index % 2 ? 1 - progress : progress;
			(row as HTMLElement).style.transform = `translateX(${-room * at}px)`;
		});
	});

	return <div ref={root}>{children}</div>;
}
