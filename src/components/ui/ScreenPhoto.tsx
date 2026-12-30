import type { CSSProperties } from "react";
import styles from "./ScreenPhoto.module.css";

export interface ScreenPhotoBlur {
	landscape: string;
	portrait: string;
}

interface ScreenPhotoProps {
	name: string;
	alt: string;
	blur: ScreenPhotoBlur;
	load?: boolean;
}

export default function ScreenPhoto({ name, alt, blur, load = true }: ScreenPhotoProps) {
	const base = `/media/home/${name}`;

	return (
		<div
			className={styles.photo}
			style={
				{
					"--landscape": `url(${blur.landscape})`,
					"--portrait": `url(${blur.portrait})`,
				} as CSSProperties
			}
		>
			{load && (
				<picture>
					<source media="(orientation: portrait)" type="image/avif" srcSet={`${base}-em-pe.avif`} />
					<source media="(orientation: portrait)" type="image/webp" srcSet={`${base}-em-pe.webp`} />
					<source type="image/avif" srcSet={`${base}-deitada.avif`} />
					<img src={`${base}-deitada.webp`} alt={alt} loading="lazy" decoding="async" />
				</picture>
			)}
		</div>
	);
}
