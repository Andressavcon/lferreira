"use client";

import { useLocale, useTranslations } from "next-intl";
import { Globe } from "lucide-react";
import { Link, usePathname } from "@/navigation";

export default function LanguageSwitcher() {
	const t = useTranslations("header");
	const locale = useLocale();
	const pathname = usePathname();
	const other = locale === "pt" ? "en" : "pt";

	return (
		<Link
			href={pathname}
			locale={other}
			hrefLang={other}
			aria-label={t("switchLanguage")}
			className="flex items-center gap-1 min-h-9 text-sm font-medium"
		>
			<Globe className="size-4" aria-hidden="true" />
			<span className="font-bogle">{locale.toUpperCase()}</span>
		</Link>
	);
}
