import { getTranslations, setRequestLocale } from "next-intl/server";
import Shop from "@/components/Shop/Shop";
import page from "@/components/ui/page.module.css";
import ui from "@/components/ui/ui.module.css";
import { pageMetadata, type PageProps } from "@/lib/seo";

export const generateMetadata = pageMetadata("shop");

export default async function ShopPage({ params }: PageProps) {
	setRequestLocale((await params).locale);
	const t = await getTranslations("shop");

	return (
		<main data-page data-tone="light" className={`${page.page} ${page.light}`}>
			<h1 className={ui.title}>{t("title")}</h1>
			<Shop />
		</main>
	);
}
