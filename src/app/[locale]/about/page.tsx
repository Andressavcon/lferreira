import { setRequestLocale } from "next-intl/server";
import About from "@/components/About/About";
import { pageMetadata, type PageProps } from "@/lib/seo";

export const generateMetadata = pageMetadata("about");

export default async function AboutPage({ params }: PageProps) {
	setRequestLocale((await params).locale);

	return <About />;
}
