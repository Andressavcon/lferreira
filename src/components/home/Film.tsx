"use client";

import { useRef, type FocusEvent } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import Lightbox, { type LightboxHandle, type LightboxPhoto } from "@/components/Gallery/Lightbox";
import { clamp, useScene } from "@/lib/motion";
import styles from "./OnTheFloor.module.css";

export default function Film({ rows }: { rows: LightboxPhoto[][] }) {
	const t = useTranslations("gallery");
	const root = useRef<HTMLDivElement>(null);
	const lightbox = useRef<LightboxHandle>(null);
	const photos = rows.flat();

	useScene(root, (box, view) => {
		const progress = clamp((view.height - box.top) / (view.height + box.height));
		[...root.current!.children].forEach((row, index) => {
			// Com o foco do teclado na fileira, ela espera parada.
			if (row.querySelector(":focus-visible")) return;
			const room = row.scrollWidth - view.width;
			const at = index % 2 ? 1 - progress : progress;
			(row as HTMLElement).style.transform = `translateX(${-room * at}px)`;
		});
	});

	// Tab leva a fileira até a foto, que pode estar fora da tela.
	const reveal = ({ currentTarget: button }: FocusEvent<HTMLButtonElement>) => {
		if (!button.matches(":focus-visible")) return;
		const row = button.parentElement!;
		const width = document.documentElement.clientWidth;
		const middle = button.offsetLeft - (width - button.offsetWidth) / 2;
		const x = Math.max(0, Math.min(row.scrollWidth - width, middle));
		row.style.transform = `translateX(${-x}px)`;
	};

	return (
		<>
			<div ref={root}>
				{rows.map((row, index) => (
					<div key={index} className={styles.film}>
						{row.map((photo) => (
							<button
								key={photo.src}
								type="button"
								aria-label={t("open", { description: photo.alt })}
								onFocus={reveal}
								onClick={(event) =>
									lightbox.current?.open(photos.indexOf(photo), event.currentTarget)
								}
							>
								<Image
									src={photo.src}
									alt=""
									width={photo.width}
									height={photo.height}
									sizes="(max-width: 700px) 285px, (max-width: 1590px) 41vw, 645px"
									style={{ backgroundImage: `url(${photo.blurDataURL})` }}
								/>
							</button>
						))}
					</div>
				))}
			</div>
			<Lightbox ref={lightbox} photos={photos} />
		</>
	);
}
