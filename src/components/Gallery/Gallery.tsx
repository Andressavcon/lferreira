"use client";

import { useRef, useState } from "react";
import NextImage from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useTranslations } from "next-intl";

import Container from "../layout/Container";
import BackgroundImage from "../layout/BackgroundImage";

import { photos } from "@/content/photos";

export default function Gallery() {
	const t = useTranslations("gallery");
	const [selected, setSelected] = useState<number | null>(null);
	const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
	const lastOpen = useRef(0);

	const total = photos.length;
	const current = selected === null ? null : photos[selected];

	const show = (index: number) => {
		const next = (index + total) % total;
		lastOpen.current = next;
		setSelected(next);
	};

	const handleKeyDown = (event: React.KeyboardEvent) => {
		if (selected === null) return;
		if (event.key === "ArrowLeft") show(selected - 1);
		if (event.key === "ArrowRight") show(selected + 1);
	};

	return (
		<main className="relative min-h-svh">
			<BackgroundImage
				src="/media/gallery/15.jpg"
				imageOpacity={0.3}
				overlayOpacity={0.6}
			/>
			<Container title={t("title")} paddingTop={true}>
				<div className="relative z-10 pt-8 pb-32">
					<div className="grid w-full grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[150px] md:auto-rows-[200px] grid-flow-dense">
						{photos.map((image, index) => {
							const isWide = image.span.includes("md:col-span-2");
							const isTall = image.span.includes("md:row-span-2");

							return (
								<button
									key={image.id}
									ref={(node) => {
										thumbs.current[index] = node;
									}}
									type="button"
									aria-label={t("open", { description: t(`photos.${image.id}`) })}
									onClick={() => show(index)}
									className={`group relative overflow-hidden rounded-lg transition-all duration-300 active:scale-95 ${
										isWide ? "col-span-2" : "col-span-1"
									} ${isTall ? "row-span-2" : "row-span-1"} ${image.span}`}
								>
									<span className="absolute inset-0 bg-black/40 z-10 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex items-center justify-center">
										<span className="text-white text-xs tracking-widest uppercase border border-white/40 px-4 py-2 scale-90 group-hover:scale-100 transition-transform">
											{t("view")}
										</span>
									</span>

									<NextImage
										src={image.src}
										alt={t(`photos.${image.id}`)}
										fill
										priority={index < 4}
										placeholder="blur"
										blurDataURL={image.blurDataURL}
										className="object-cover transition-transform duration-700 group-hover:scale-110"
										sizes={
											isWide
												? "(max-width: 768px) 100vw, 50vw"
												: "(max-width: 768px) 50vw, 25vw"
										}
									/>
								</button>
							);
						})}
					</div>
				</div>
			</Container>

			<Dialog.Root
				open={selected !== null}
				onOpenChange={(open) => !open && setSelected(null)}
			>
				<Dialog.Portal>
					<Dialog.Overlay className="fixed inset-0 z-[60] bg-black/95" />
					<Dialog.Content
						aria-describedby={undefined}
						onKeyDown={handleKeyDown}
						onCloseAutoFocus={(event) => {
							event.preventDefault();
							thumbs.current[lastOpen.current]?.focus();
						}}
						className="fixed inset-0 z-[60] flex flex-col p-4 md:p-8 text-white outline-none"
					>
						<Dialog.Title className="sr-only">
							{current && t(`photos.${current.id}`)}
						</Dialog.Title>

						<Dialog.Close
							aria-label={t("close")}
							className="self-end flex h-12 w-12 items-center justify-center text-white/80 hover:text-white"
						>
							<X size={32} />
						</Dialog.Close>

						<div className="relative flex-1">
							{current && (
								<NextImage
									key={current.id}
									src={current.src}
									alt={t(`photos.${current.id}`)}
									fill
									className="object-contain"
									placeholder="blur"
									blurDataURL={current.blurDataURL}
									sizes="100vw"
								/>
							)}
						</div>

						<div className="flex items-center justify-center gap-6 pt-4">
							<button
								type="button"
								aria-label={t("previous")}
								onClick={() => selected !== null && show(selected - 1)}
								className="flex h-12 w-12 items-center justify-center"
							>
								<ChevronLeft size={32} />
							</button>
							<span aria-live="polite">
								{t("position", { current: (selected ?? 0) + 1, total })}
							</span>
							<button
								type="button"
								aria-label={t("next")}
								onClick={() => selected !== null && show(selected + 1)}
								className="flex h-12 w-12 items-center justify-center"
							>
								<ChevronRight size={32} />
							</button>
						</div>
					</Dialog.Content>
				</Dialog.Portal>
			</Dialog.Root>
		</main>
	);
}
