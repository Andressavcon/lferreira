import { setRequestLocale } from "next-intl/server";
import PressKit from "@/components/PressKit/PressKit";
import { pageMetadata, type PageProps } from "@/lib/seo";

export const generateMetadata = pageMetadata("presskit");

export default async function PressKitPage({ params }: PageProps) {
	setRequestLocale((await params).locale);

	return <PressKit />;
}
