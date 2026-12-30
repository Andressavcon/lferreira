"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import ui from "@/components/ui/ui.module.css";
import type { Product } from "@/content/products";
import { whatsappUrl } from "@/lib/utils";
import InterestForm from "./InterestForm";

export default function Offer({ product }: { product: Product }) {
	const t = useTranslations("shop");
	const locale = useLocale() as keyof Product["name"];
	const name = product.name[locale];

	if (product.status === "available") return <Purchase product={product} name={name} />;
	if (product.status === "soldOut") return <p>{t("status.soldOut")}</p>;
	return <InterestForm product={name.toUpperCase()} sizes={product.options.values} />;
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
