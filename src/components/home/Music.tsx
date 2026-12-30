import { useTranslations } from "next-intl";
import Link from "@/components/ui/PageLink";
import ui from "@/components/ui/ui.module.css";
import Tracks from "./Tracks";
import styles from "./Music.module.css";

export default function Music() {
	const t = useTranslations("home.music");

	return (
		<section id="musica" data-tone="dark" className={styles.music}>
			<h2 className={ui.title}>{t("title")}</h2>
			<Tracks />
			<Link href="/music" className={`${ui.ghost} ${styles.more}`}>
				{t("more")}
			</Link>
		</section>
	);
}
