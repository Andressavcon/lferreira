"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Menu } from "lucide-react";
import {
	Sheet,
	SheetContent,
	SheetTrigger,
	SheetTitle,
} from "@/components/ui/sheet";
import { Link, usePathname } from "@/navigation";
import LanguageSwitcher from "../LanguageSwitcher";
import styles from "./Header.module.css";

const ITEMS = [
	{ href: "/", key: "home" },
	{ href: "/about", key: "about" },
	{ href: "/music", key: "music" },
	{ href: "/gallery", key: "gallery" },
	{ href: "/videos", key: "videos" },
	{ href: "/shop", key: "shop" },
	{ href: "/contact", key: "contact" },
] as const;

export default function Nav() {
	const pathname = usePathname();
	const t = useTranslations("header");
	const [open, setOpen] = useState(false);
	const [musicSeen, setMusicSeen] = useState(false);

	const handleClick = (href: string) => {
		setOpen(false);
		if (href === "/music") setMusicSeen(true);
	};

	return (
		<div className="flex items-center">
			{/* Desktop */}
			<nav
				aria-label={t("menu")}
				className="hidden lg:flex items-center gap-8 pt-1 mr-8"
			>
				{ITEMS.map(({ href, key }) => {
					const isActive = pathname === href;
					const highlight = href === "/music" && !musicSeen;

					return (
						<Link
							key={href}
							href={href}
							onClick={() => handleClick(href)}
							aria-current={isActive ? "page" : undefined}
							className={`${styles.link} ${isActive ? styles.active : ""} ${
								highlight ? styles.pulse : ""
							} font-semibold relative px-2`}
						>
							{t(key)}
							{highlight && (
								<span className="absolute -top-1 -right-1 h-1 w-1 rounded-full bg-cyan-500" />
							)}
						</Link>
					);
				})}
			</nav>

			{/* Mobile */}
			<div className="lg:hidden flex items-center">
				<Sheet open={open} onOpenChange={setOpen}>
					<SheetTrigger asChild>
						<button className="p-2 text-white" aria-label={t("menu")}>
							<Menu size={32} />
						</button>
					</SheetTrigger>

					<SheetContent
						side="right"
						aria-describedby={undefined}
						className="bg-black/90 backdrop-blur-xl border-zinc-800 p-0 text-white w-[250px]"
					>
						<SheetTitle className="sr-only">{t("menu")}</SheetTitle>

						<nav className="flex flex-col mt-20 px-8 h-full overflow-y-auto">
							{ITEMS.map(({ href, key }) => {
								const isActive = pathname === href;

								return (
									<Link
										key={href}
										href={href}
										onClick={() => handleClick(href)}
										aria-current={isActive ? "page" : undefined}
										className={`py-4 text-left text-xl font-semibold uppercase tracking-[0.2em] border-b border-white/5 transition-colors flex items-center justify-between ${
											isActive ? "text-cyan-400" : "text-white/60"
										}`}
									>
										{t(key)}
										{href === "/music" && !musicSeen && (
											<span className="ml-2 w-1.5 h-1.5 bg-cyan-400 rounded-full" />
										)}
									</Link>
								);
							})}

							<div className="mt-8 pt-8 scale-125 origin-left">
								<LanguageSwitcher />
							</div>
						</nav>
					</SheetContent>
				</Sheet>
			</div>
		</div>
	);
}
