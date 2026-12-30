"use client";
import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";
import { useTranslations } from "next-intl";

export function ScrollToTop() {
	const t = useTranslations("header");
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		const update = () => setIsVisible(window.scrollY > 200);

		update();
		window.addEventListener("scroll", update, { passive: true });

		return () => window.removeEventListener("scroll", update);
	}, []);

	return (
		<button
			type="button"
			onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
			aria-label={t("backToTop")}
			className={`[body:has([data-player])_&]:hidden fixed bottom-8 right-8 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-black/60 border border-white/10 text-white backdrop-blur-md hover:bg-white/10 transition-all duration-500 ${
				isVisible ? "opacity-100" : "invisible opacity-0 translate-y-10"
			}`}
		>
			<ChevronUp size={20} />
		</button>
	);
}
