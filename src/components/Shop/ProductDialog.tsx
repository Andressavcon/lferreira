"use client";

import { useEffect, useId, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { Product } from "@/content/products";
import Offer from "./Offer";
import styles from "./Offer.module.css";
import ProductMedia from "./ProductMedia";

interface ProductDialogProps {
	product: Product;
	onClose: () => void;
}

export default function ProductDialog({ product, onClose }: ProductDialogProps) {
	const t = useTranslations("shop");
	const locale = useLocale() as keyof Product["name"];
	const dialog = useRef<HTMLDialogElement>(null);
	const title = useId();

	useEffect(() => {
		const element = dialog.current;
		if (element && !element.open) element.showModal();
	}, []);

	return (
		<dialog
			ref={dialog}
			aria-labelledby={title}
			className={styles.dialog}
			onClose={onClose}
			onClick={(event) => {
				if (event.target === dialog.current) dialog.current.close();
			}}
		>
			<div className={styles.columns}>
				<ProductMedia product={product} className={styles.media} />
				<div className={styles.content}>
					<h3 id={title}>{product.name[locale]}</h3>
					<Offer product={product} />
					<button
						type="button"
						className={styles.close}
						onClick={() => dialog.current?.close()}
					>
						{t("modal.close")}
					</button>
				</div>
			</div>
		</dialog>
	);
}
