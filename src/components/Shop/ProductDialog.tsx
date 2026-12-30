"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import ui from "@/components/ui/ui.module.css";
import type { Product } from "@/content/products";
import { whatsappUrl } from "@/lib/utils";
import InterestForm from "./InterestForm";
import ProductMedia from "./ProductMedia";
import styles from "./ProductDialog.module.css";

interface ProductDialogProps {
	product: Product;
	onClose: () => void;
}

/** Em breve: cadastro para ser avisado. À venda: abre a conversa no WhatsApp. */
export default function ProductDialog({ product, onClose }: ProductDialogProps) {
	const t = useTranslations("shop");
	const locale = useLocale() as keyof Product["name"];
	const dialog = useRef<HTMLDialogElement>(null);
	const title = useId();
	const name = product.name[locale];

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
					<h3 id={title}>{name}</h3>
					{product.status === "available" ? (
						<Purchase product={product} name={name} />
					) : (
						<InterestForm product={name.toUpperCase()} sizes={product.options.values} />
					)}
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

function Purchase({ product, name }: { product: Product; name: string }) {
	const t = useTranslations("shop");
	const { type, values } = product.options;
	const [option, setOption] = useState(values[0]);
	const price = product.price ?? 0;

	return (
		<>
			<p>{t("status.available", { price })}</p>
			{product.madeToOrder && <p>{t("madeToOrder")}</p>}
			<fieldset className={ui.choices}>
				<legend>{t(`options.${type}`)}</legend>
				{values.map((value) => (
					<label key={value}>
						<input
							type="radio"
							name="option"
							value={value}
							checked={option === value}
							onChange={() => setOption(value)}
						/>
						<span>{value}</span>
					</label>
				))}
			</fieldset>
			<a
				href={whatsappUrl(t("buyMessage", { type, name, option, price }))}
				target="_blank"
				rel="noopener noreferrer"
				className={ui.button}
			>
				{t("action.available")}
			</a>
		</>
	);
}
