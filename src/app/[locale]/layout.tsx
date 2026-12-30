import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { getMessages } from "next-intl/server";
import type { Metadata } from "next";
import { Archivo } from "next/font/google";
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
	metadataBase: new URL("https://www.lferreiralive.com.br"),
	title: "LFERREIRA",
	description: "DJ & Music Producer",
	alternates: {
		canonical: "/",
		languages: {
			"pt-BR": "/pt",
			"en-US": "/en",
		},
	},
	openGraph: {
		title: "LFERREIRA",
		description: "DJ & Music Producer",
		type: "website",
	},
};

interface LocaleLayoutProps {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
	children,
	params,
}: LocaleLayoutProps) {
	const { locale } = await params;

	let messages;
	try {
		messages = await getMessages({ locale });
	} catch {
		notFound();
	}

	return (
		<html lang={locale}>
			<body className={`${archivo.variable} font-sans`}>
				<NextIntlClientProvider locale={locale} messages={messages}>
					<ClientLayout>{children}</ClientLayout>
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
