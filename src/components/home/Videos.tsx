import { useLocale, useTranslations } from "next-intl";
import { videoItem, videos } from "@/content/videos";
import Link from "@/components/ui/PageLink";
import ui from "@/components/ui/ui.module.css";
import VideoGrid from "./VideoGrid";
import styles from "./Videos.module.css";

const ON_HOME = 4;

export default function Videos() {
	const t = useTranslations("home.videos");
	const locale = useLocale();
	const items = videos.slice(0, ON_HOME).map((video) => videoItem(video, locale));

	return (
		<section id="videos" data-tone="light" className={styles.videos}>
			<div className={ui.head}>
				<h2 className={ui.title}>{t("title")}</h2>
				<Link href="/videos" className={ui.ghost}>
					{t("all")}
				</Link>
			</div>
			<VideoGrid items={items} />
		</section>
	);
}
