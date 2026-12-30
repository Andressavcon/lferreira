import { setRequestLocale } from "next-intl/server";
import Shop from "@/components/Shop/Shop";
import { pageMetadata, type PageProps } from "@/lib/seo";

export const generateMetadata = pageMetadata("shop");

export default async function ShopPage({ params }: PageProps) {
	setRequestLocale((await params).locale);

	return <Shop />;
}
