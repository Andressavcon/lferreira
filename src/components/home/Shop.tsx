import { useTranslations } from "next-intl";
import { products } from "@/content/products";
import Shelf from "./Shelf";
import styles from "./Shop.module.css";

export default function Shop() {
	const t = useTranslations("home.shop");
	if (!products.length) return null;

	return (
		<section id="loja" data-tone="light" className={styles.shop}>
			<Shelf title={t("title")} products={products} />
		</section>
	);
}
