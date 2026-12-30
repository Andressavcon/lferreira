"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useLocale, useTranslations } from "next-intl";
import ProductMedia from "@/components/Shop/ProductMedia";
import ui from "@/components/ui/ui.module.css";
import type { Product } from "@/content/products";
import { smooth, useReducedMotion, useScene } from "@/lib/motion";
import { Link } from "@/navigation";
import styles from "./Shop.module.css";

// O formulário só baixa quando alguém abre um produto.
const ProductDialog = dynamic(() => import("@/components/Shop/ProductDialog"), {
	ssr: false,
});

interface ShelfProps {
	title: string;
	products: Product[];
}

/** Com um produto, ele ocupa a largura toda. Com mais, vira prateleira. */
export default function Shelf({ title, products }: ShelfProps) {
	const t = useTranslations("shop");
	const locale = useLocale() as keyof Product["name"];
	const root = useRef<HTMLDivElement>(null);
	const shelf = useRef<HTMLUListElement>(null);
	const [selected, setSelected] = useState<Product | null>(null);
	const reduced = useReducedMotion();
	const single = products.length === 1;

	// Os produtos entram pela direita.
	useScene(root, (box, view) => {
		const away = 1 - smooth(0, 1, (view.height - box.top) / (view.height * 0.8));
		shelf.current!.style.transform = away ? `translateX(${away * 46}vw)` : "";
	});

	const slide = (step: 1 | -1) =>
		shelf.current?.scrollBy({
			left: step * shelf.current.clientWidth * 0.6,
			behavior: reduced ? "auto" : "smooth",
		});

	return (
		<div ref={root}>
			<div className={`${ui.head} ${styles.head}`}>
				<h2 className={ui.title}>{title}</h2>
				{!single && (
					<div className={styles.arrows}>
						<button type="button" aria-label={t("previous")} onClick={() => slide(-1)}>
							←
						</button>
						<button type="button" aria-label={t("next")} onClick={() => slide(1)}>
							→
						</button>
					</div>
				)}
			</div>

			<ul ref={shelf} className={single ? styles.single : styles.shelf}>
				{products.map((product) => (
					<li key={product.slug}>
						<ProductMedia product={product} className={styles.media} />
						<div className={styles.info}>
							<h3>{product.name[locale]}</h3>
							<p>{t(`status.${product.status}`, { price: product.price ?? 0 })}</p>
							<p>{t(`options.${product.options.type}`)}: {product.options.values.join(", ")}</p>
							{product.madeToOrder && <p>{t("madeToOrder")}</p>}
							<button
								type="button"
								className={`${ui.button} ${ui.onDark}`}
								disabled={product.status === "soldOut"}
								onClick={() => setSelected(product)}
							>
								{t(`action.${product.status}`)}
							</button>
							<Link href="/shop" className={styles.all}>
								{t("all")}
							</Link>
						</div>
					</li>
				))}
			</ul>

			{selected && (
				<ProductDialog product={selected} onClose={() => setSelected(null)} />
			)}
		</div>
	);
}
