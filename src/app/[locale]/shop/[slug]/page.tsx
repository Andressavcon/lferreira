import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import Offer from "@/components/Shop/Offer";
import offer from "@/components/Shop/Offer.module.css";
import ProductMedia from "@/components/Shop/ProductMedia";
import { products, type Product } from "@/content/products";
import { buildMetadata } from "@/lib/seo";
import Link from "@/components/ui/PageLink";
import styles from "./product.module.css";

type ProductPageProps = { params: Promise<{ locale: string; slug: string }> };

const find = (slug: string) => products.find((product) => product.slug === slug);

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
	const { locale, slug } = await params;
	const product = find(slug);
	if (!product) return {};

	const t = await getTranslations({ locale, namespace: "shop" });
	const name = product.name[locale as keyof Product["name"]];
	return buildMetadata({
		locale,
		path: `/shop/${slug}`,
		title: `${name} | LFERREIRA`,
		description: `${name}. ${t(`status.${product.status}`, { price: product.price ?? 0 })}.`,
		image: product.media?.image,
	});
}

export default async function ProductPage({ params }: ProductPageProps) {
	const { locale, slug } = await params;
	setRequestLocale(locale);
	const product = find(slug);
	if (!product) notFound();
	const t = await getTranslations("shop");

	return (
		<main data-page data-tone="light" className={styles.product}>
			<ProductMedia product={product} className={styles.media} priority />
			<div className={`${offer.content} ${styles.content}`}>
				<h1>{product.name[locale as keyof Product["name"]]}</h1>
				<Offer product={product} />
				<Link href="/shop" className={offer.close}>
					{t("back")}
				</Link>
			</div>
		</main>
	);
}
