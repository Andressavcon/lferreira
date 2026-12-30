"use client";

import { useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { onScrollFrame } from "@/lib/motion";
import { Link, usePathname } from "@/navigation";
import styles from "./Header.module.css";

/** Na home, os itens levam à seção. Nas outras páginas, à página inteira. */
const ITEMS = [
	{ key: "music", section: "#musica", page: "/music" },
	{ key: "gallery", page: "/gallery" },
	{ key: "videos", section: "#videos", page: "/videos" },
	{ key: "shop", section: "#loja", page: "/shop" },
	{ key: "about", section: "#sobre", page: "/about" },
	{ key: "hire", section: "#contratar", page: "/#contratar" },
] as const;

/** O menu fica claro ou escuro conforme a seção que está atrás dele. */
function useTone(pathname: string) {
	const header = useRef<HTMLElement>(null);

	useEffect(() => {
		const bar = header.current!;
		const sections = document.querySelectorAll<HTMLElement>("[data-tone]");
		const line = bar.offsetHeight / 2;

		return onScrollFrame(() => {
			let tone = "dark";
			for (const section of sections) {
				const box = section.getBoundingClientRect();
				if (box.top <= line && box.bottom > line) tone = section.dataset.tone!;
			}
			if (bar.dataset.current !== tone) bar.dataset.current = tone;
		});
	}, [pathname]);

	return header;
}

export default function Header() {
	const t = useTranslations("header");
	const locale = useLocale();
	const pathname = usePathname();
	const header = useTone(pathname);
	const menu = useRef<HTMLDialogElement>(null);
	const other = locale === "pt" ? "en" : "pt";
	const isHome = pathname === "/";

	const close = () => menu.current?.close();

	const links = ITEMS.map((item) => {
		const className = item.key === "hire" ? styles.hire : styles.link;
		const label = t(item.key);

		// A âncora nativa chega na hora, sem atravessar as transições do caminho.
		return isHome && "section" in item ? (
			<a key={item.key} href={item.section} onClick={close} className={className}>
				{label}
			</a>
		) : (
			<Link
				key={item.key}
				href={item.page}
				onClick={close}
				aria-current={pathname === item.page ? "page" : undefined}
				className={className}
			>
				{label}
			</Link>
		);
	});

	const language = (
		<Link
			href={pathname}
			locale={other}
			hrefLang={other}
			aria-label={t("switchLanguage")}
			className={styles.link}
		>
			{other.toUpperCase()}
		</Link>
	);

	return (
		<header ref={header} className={styles.header} data-current="dark">
			<Link href="/" aria-label={t("homeLink")} className={styles.home}>
				<span className={styles.symbol} />
			</Link>

			<nav aria-label={t("menu")} className={styles.wide}>
				{links.slice(0, -1)}
				{language}
			</nav>
			<button
				type="button"
				className={styles.open}
				aria-haspopup="dialog"
				onClick={() => menu.current?.showModal()}
			>
				{t("menu")}
			</button>
			{links.at(-1)}

			<dialog ref={menu} className={styles.menu} aria-label={t("menu")}>
				<button type="button" className={styles.close} onClick={close}>
					{t("close")}
				</button>
				<nav aria-label={t("menu")} className={styles.list}>
					{links}
				</nav>
				<div className={styles.language}>{language}</div>
			</dialog>
		</header>
	);
}
