import { setRequestLocale } from "next-intl/server";
import Contact from "@/components/Contact/Contact";
import { pageMetadata, type PageProps } from "@/lib/seo";

export const generateMetadata = pageMetadata("contact");

export default async function ContactPage({ params }: PageProps) {
	setRequestLocale((await params).locale);

	return <Contact />;
}
