import { useTranslations } from "next-intl";
import Link from "@/components/ui/PageLink";
import ui from "@/components/ui/ui.module.css";
import { stripPhotos } from "@/content/photos";
import Film from "./Film";
import styles from "./OnTheFloor.module.css";

export default function OnTheFloor() {
	const t = useTranslations();
	const rows = stripPhotos.map((row) => row.map((photo) => ({ ...photo, alt: t(photo.alt) })));

	return (
		<section id="fotos" data-tone="dark" className={styles.strip}>
			<div className={`${ui.head} ${styles.head}`}>
				<h2 className={ui.title}>{t("home.floor.title")}</h2>
				<Link href="/gallery" className={`${ui.button} ${ui.onDark}`}>
					{t("home.floor.all")}
				</Link>
			</div>
			<Film rows={rows} />
		</section>
	);
}
