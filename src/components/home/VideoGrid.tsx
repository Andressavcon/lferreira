"use client";

import { useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { usePlayer } from "@/components/player/PlayerProvider";
import type { VideoItem } from "@/content/videos";
import { smooth, useScene } from "@/lib/motion";
import ui from "@/components/ui/ui.module.css";
import styles from "./Videos.module.css";

interface VideoGridProps {
	items: VideoItem[];
	columns?: 2 | 3;
	priority?: boolean;
}

export default function VideoGrid({ items, columns = 3, priority }: VideoGridProps) {
	const t = useTranslations("videos");
	const { pause } = usePlayer();
	const featured = useRef<HTMLDivElement>(null);
	const dialog = useRef<HTMLDialogElement>(null);
	const [open, setOpen] = useState<VideoItem | null>(null);

	useScene(featured, (box, view) => {
		const closed = 1 - smooth(0, 1, (view.height - box.top) / (view.height * 0.72));
		const frame = featured.current!;
		frame.style.clipPath = `inset(${closed * 16}% ${closed * 24}%)`;
		frame.querySelector("img")!.style.transform = `scale(${1 + closed * 0.25})`;
	});

	const watch = (event: MouseEvent, item: VideoItem) => {
		// Ctrl, Shift e botão do meio continuam abrindo o YouTube em outra aba.
		if (event.ctrlKey || event.metaKey || event.shiftKey) return;
		event.preventDefault();
		pause();
		setOpen(item);
		dialog.current?.showModal();
	};

	return (
		<>
			<ul className={styles.grid} data-columns={columns}>
				{items.map((item, index) => (
					<li key={item.id}>
						<a
							href={`https://www.youtube.com/watch?v=${item.id}`}
							onClick={(event) => watch(event, item)}
						>
							<div
								ref={index === 0 ? featured : undefined}
								className={styles.frame}
							>
								<Image
									src={item.cover}
									alt=""
									fill
									priority={priority && index === 0}
									sizes={index === 0 ? "100vw" : `(max-width: 700px) 100vw, ${columns === 2 ? 50 : 33}vw`}
								/>
								<span className={styles.watch}>
									<svg viewBox="0 0 20 20" aria-hidden="true">
										<path d="M5 2v16l13-8z" />
									</svg>
									{t("watch")}
								</span>
							</div>
							<b>{item.title}</b>
							<span>{item.info}</span>
						</a>
					</li>
				))}
			</ul>

			<dialog
				ref={dialog}
				className={styles.dialog}
				aria-label={open?.title}
				onClose={() => setOpen(null)}
			>
				<div className={styles.bar}>
					<b>{open?.title}</b>
					<button
						type="button"
						className={`${ui.button} ${ui.onDark}`}
						onClick={() => dialog.current?.close()}
					>
						{t("close")}
					</button>
				</div>
				{open && (
					<iframe
						src={`https://www.youtube-nocookie.com/embed/${open.id}?autoplay=1&rel=0`}
						title={open.title}
						allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
						allowFullScreen
					/>
				)}
			</dialog>
		</>
	);
}
