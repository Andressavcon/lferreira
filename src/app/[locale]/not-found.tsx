import { useTranslations } from "next-intl";
import page from "@/components/ui/page.module.css";
import ui from "@/components/ui/ui.module.css";
import Link from "@/components/ui/PageLink";
import styles from "./not-found.module.css";

export default function NotFound() {
	const t = useTranslations("notFound");

	return (
		<main data-page data-tone="dark" className={`${page.page} ${styles.lost}`}>
			<p aria-hidden className={styles.number}>
				404
			</p>
			<div>
				<h1 className={ui.title}>{t("title")}</h1>
				<p className={styles.text}>{t("text")}</p>
				<div className={styles.links}>
					<Link href="/" className={`${ui.button} ${ui.onDark}`}>
						{t("home")}
					</Link>
					<Link href="/music" className={ui.ghost}>
						{t("music")}
					</Link>
				</div>
			</div>
		</main>
	);
}
