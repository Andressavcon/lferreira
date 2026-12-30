"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import type { Product } from "@/content/products";
import { useReducedMotion } from "@/lib/motion";

interface ProductMediaProps {
	product: Product;
	className?: string;
}

/** O vídeo só baixa e roda na tela. Com movimento reduzido, fica a foto. */
export default function ProductMedia({ product, className }: ProductMediaProps) {
	const locale = useLocale() as keyof Product["name"];
	const video = useRef<HTMLVideoElement>(null);
	const reduced = useReducedMotion();
	const { media, name } = product;

	useEffect(() => {
		const element = video.current;
		if (!element || reduced) return;

		const observer = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting) void element.play().catch(() => {});
			else element.pause();
		});
		observer.observe(element);
		return () => {
			observer.disconnect();
			element.pause();
		};
	}, [reduced]);

	if (!media) return null;

	return (
		<div className={className}>
			{media.video ? (
				<video
					ref={video}
					src={media.video}
					poster={media.image}
					aria-label={name[locale]}
					preload="none"
					muted
					loop
					playsInline
				/>
			) : (
				<Image src={media.image} alt={name[locale]} width={900} height={1125} />
			)}
		</div>
	);
}
