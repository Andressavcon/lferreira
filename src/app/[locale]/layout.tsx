import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { SITE_URL } from "@/content/artist";
import { routing } from "@/navigation";
import ClientLayout from "./ClientLayout";
import "../globals.css";

// Variável nos eixos de peso e largura; o Next baixa e serve do próprio site.
const archivo = Archivo({
	subsets: ["latin"],
	axes: ["wdth"],
	variable: "--font-archivo",
	display: "swap",
});

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: "LFERREIRA",
};

export const generateStaticParams = () =>
	routing.locales.map((locale) => ({ locale }));

interface LocaleLayoutProps {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
	children,
	params,
}: LocaleLayoutProps) {
	const { locale } = await params;

	if (!hasLocale(routing.locales, locale)) notFound();
	setRequestLocale(locale);

	return (
		<html lang={locale === "pt" ? "pt-BR" : locale} suppressHydrationWarning>
			<body className={`${archivo.variable} font-sans`}>
				<NextIntlClientProvider>
					<ClientLayout>{children}</ClientLayout>
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
