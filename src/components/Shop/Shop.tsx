import { useLocale, useTranslations } from "next-intl";
import ui from "@/components/ui/ui.module.css";
import { products, type Product } from "@/content/products";
import Link from "@/components/ui/PageLink";
import ProductMedia from "./ProductMedia";
import styles from "./Shop.module.css";

export default function Shop() {
	const t = useTranslations("shop");
	const locale = useLocale() as keyof Product["name"];

	return (
		<ul className={products.length === 1 ? styles.single : styles.list}>
			{products.map((product) => {
				const href = `/shop/${product.slug}`;
				const { type, values } = product.options;

				return (
					<li key={product.slug}>
						<Link href={href} tabIndex={-1} aria-hidden className={styles.media}>
							<ProductMedia product={product} priority />
						</Link>
						<div className={styles.info}>
							<h2>
								<Link href={href}>{product.name[locale]}</Link>
							</h2>
							<p>{t(`status.${product.status}`, { price: product.price ?? 0 })}</p>
							<p>{t(`options.${type}`)}: {values.join(", ")}</p>
							{product.madeToOrder && <p>{t("madeToOrder")}</p>}
							{product.status !== "soldOut" && (
								<Link href={href} className={ui.button}>
									{t(`action.${product.status}`)}
								</Link>
							)}
						</div>
					</li>
				);
			})}
		</ul>
	);
}
