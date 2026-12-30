"use client";

import {
	useImperativeHandle,
	useRef,
	useState,
	type KeyboardEvent,
	type PointerEvent,
	type Ref,
} from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useReducedMotion } from "@/lib/motion";
import styles from "./Gallery.module.css";

export interface LightboxPhoto {
	src: string;
	width: number;
	height: number;
	blurDataURL: string;
	alt: string;
}

export interface LightboxHandle {
	open: (index: number, from: HTMLElement) => void;
}

const NAME = "foto";
const SWIPE = 45;

interface LightboxProps {
	photos: LightboxPhoto[];
	ref: Ref<LightboxHandle>;
}

export default function Lightbox({ photos, ref }: LightboxProps) {
	const t = useTranslations("gallery");
	const reduced = useReducedMotion();
	const dialog = useRef<HTMLDialogElement>(null);
	const origin = useRef<HTMLElement | null>(null);
	const start = useRef<{ x: number; y: number } | null>(null);
	const [index, setIndex] = useState<number | null>(null);
	const [thumb, setThumb] = useState("");
	const photo = index === null ? null : photos[index];

	const morph = (thumbnail: HTMLElement | null | undefined, opening: boolean, run: () => void) => {
		if (!document.startViewTransition || reduced || !thumbnail) return run();

		if (opening) thumbnail.style.viewTransitionName = NAME;
		const transition = document.startViewTransition(() => {
			run();
			thumbnail.style.viewTransitionName = opening ? "" : NAME;
		});
		transition.finished.finally(() => {
			thumbnail.style.viewTransitionName = "";
		});
	};

	useImperativeHandle(ref, () => ({
		open(next, from) {
			const image = from.querySelector("img");
			origin.current = from;
			morph(image, true, () => {
				flushSync(() => {
					setThumb(image?.currentSrc ?? "");
					setIndex(next);
				});
				dialog.current?.showModal();
			});
		},
	}));

	const show = (next: number) => {
		setThumb("");
		setIndex((next + photos.length) % photos.length);
	};
	const step = (by: 1 | -1) => index !== null && show(index + by);

	// A foto só volta para a miniatura se ainda for a mesma que abriu.
	const close = () => {
		morph(thumb ? origin.current?.querySelector("img") : null, false, () =>
			dialog.current?.close()
		);
	};

	const onKeyDown = (event: KeyboardEvent) => {
		if (event.key === "ArrowLeft") step(-1);
		if (event.key === "ArrowRight") step(1);
		if (event.key !== "Tab") return;

		const buttons = [...dialog.current!.querySelectorAll("button")];
		const edge = event.shiftKey ? buttons[0] : buttons.at(-1);
		if (document.activeElement !== edge) return;
		event.preventDefault();
		(event.shiftKey ? buttons.at(-1) : buttons[0])?.focus();
	};

	const onPointerUp = (event: PointerEvent) => {
		if (!start.current) return;
		const x = event.clientX - start.current.x;
		const y = event.clientY - start.current.y;
		start.current = null;
		if (Math.abs(x) > SWIPE && Math.abs(x) > Math.abs(y)) step(x < 0 ? 1 : -1);
	};

	return (
		<dialog
			ref={dialog}
			className={styles.dialog}
			aria-label={photo?.alt}
			onKeyDown={onKeyDown}
			onCancel={(event) => {
				event.preventDefault();
				close();
			}}
			onClose={() => {
				setIndex(null);
				origin.current?.focus();
			}}
		>
			<div className={styles.bar}>
				<span aria-live="polite">
					{photo && t("position", { current: index! + 1, total: photos.length })}
				</span>
				<button type="button" onClick={close}>
					{t("close")}
				</button>
			</div>
			<div
				className={styles.stage}
				onPointerDown={(event) => {
					start.current = event.isPrimary ? { x: event.clientX, y: event.clientY } : null;
				}}
				onPointerUp={onPointerUp}
				onPointerCancel={() => {
					start.current = null;
				}}
			>
				{photo && (
					<Image
						key={photo.src}
						src={photo.src}
						alt={photo.alt}
						width={photo.width}
						height={photo.height}
						loading="eager"
						draggable={false}
						sizes="100vw"
						style={
							{
								"--ratio": photo.width / photo.height,
								viewTransitionName: thumb ? NAME : undefined,
								backgroundImage: `url(${thumb || photo.blurDataURL})`,
							} as React.CSSProperties
						}
					/>
				)}
			</div>
			<div className={styles.bar}>
				<span />
				<div className={styles.arrows}>
					<button type="button" aria-label={t("previous")} onClick={() => step(-1)}>
						←
					</button>
					<button type="button" aria-label={t("next")} onClick={() => step(1)}>
						→
					</button>
				</div>
			</div>
		</dialog>
	);
}
