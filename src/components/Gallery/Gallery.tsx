"use client";

import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Layout } from "@/content/photos";
import Lightbox, { type LightboxHandle, type LightboxPhoto } from "./Lightbox";
import styles from "./Gallery.module.css";

const HALF = "(max-width: 700px) 50vw, 33vw";
const WHOLE = "(max-width: 700px) 100vw, 66vw";
const SIZES: Record<Layout, string[]> = {
	left: [WHOLE, HALF, HALF],
	right: [HALF, HALF, WHOLE],
	thirds: ["(max-width: 700px) 100vw, 33vw", HALF, HALF],
	halves: ["(max-width: 700px) 100vw, 50vw", "(max-width: 700px) 100vw, 50vw"],
	tall: ["31vw", "69vw"],
};

interface GalleryProps {
	blocks: { layout: Layout; photos: LightboxPhoto[] }[];
}

export default function Gallery({ blocks }: GalleryProps) {
	const t = useTranslations("gallery");
	const lightbox = useRef<LightboxHandle>(null);
	const photos = blocks.flatMap((block) => block.photos);

	return (
		<>
			{blocks.map(({ layout, photos: group }, row) => (
				<div key={row} className={`${styles.block} ${styles[layout]}`}>
					{group.map((photo, index) => (
						<button
							key={photo.src}
							type="button"
							aria-label={t("open", { description: photo.alt })}
							onClick={(event) =>
								lightbox.current?.open(photos.indexOf(photo), event.currentTarget)
							}
						>
							<Image
								src={photo.src}
								alt=""
								width={photo.width}
								height={photo.height}
								priority={row < 2 && index === 0}
								sizes={SIZES[layout][index]}
								style={{ backgroundImage: `url(${photo.blurDataURL})` }}
							/>
						</button>
					))}
				</div>
			))}
			<Lightbox ref={lightbox} photos={photos} />
		</>
	);
}
