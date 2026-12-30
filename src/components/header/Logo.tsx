"use client";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/navigation";

export default function Logo() {
	const t = useTranslations("header");

	return (
		<Link
			href="/"
			aria-label={t("homeLink")}
			className="flex items-center transition-opacity hover:opacity-80"
		>
			<div className="relative w-32 md:w-40">
				<Image
					src="/img/logo/lferreira.svg"
					alt=""
					width={160}
					height={40}
					className="w-full h-auto"
					priority
				/>
			</div>
		</Link>
	);
}
