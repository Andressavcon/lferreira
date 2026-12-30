import { useLocale, useTranslations } from "next-intl";
import { formatVideoDate, videos } from "@/content/videos";
import { Link } from "@/navigation";
import ui from "@/components/ui/ui.module.css";
import VideoGrid from "./VideoGrid";
import styles from "./Videos.module.css";

/** Os outros vídeos ficam só na página de vídeos. */
const ON_HOME = 4;

export default function Videos() {
	const t = useTranslations("home.videos");
	const locale = useLocale();
	const items = videos.slice(0, ON_HOME).map(({ id, title, place, date, detail, cover }) => ({
		id,
		title,
		cover,
		info: [detail?.[locale as "pt" | "en"], place, formatVideoDate(date, locale)]
			.filter(Boolean)
			.join(", "),
	}));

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
