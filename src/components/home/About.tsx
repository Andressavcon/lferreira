import Image from "next/image";
import { useTranslations } from "next-intl";
import { artist } from "@/content/artist";
import media from "@/content/media.json";
import { Link } from "@/navigation";
import ui from "@/components/ui/ui.module.css";
import Stretch from "./Stretch";
import styles from "./About.module.css";

const PORTRAIT = "/media/about-portrait.jpg";
const FACTS = ["years", "streams", "beatport", "radio"] as const;

export default function About() {
	const t = useTranslations("home.about");
	const { width, height, blurDataURL } = media[PORTRAIT];
	const years = new Date().getFullYear() - Number(artist.foundedIn);

	return (
		<section id="sobre" data-tone="dark" className={styles.about}>
			<Image
				src={PORTRAIT}
				alt={t("portrait")}
				width={width}
				height={height}
				sizes="(max-width: 899px) 100vw, 45vw"
				style={{ backgroundImage: `url(${blurDataURL})` }}
				className={styles.portrait}
			/>
			<div className={styles.text}>
				<Stretch className={`${ui.title} ${styles.name}`} words={artist.person.split(" ")} />
				<p>{t("p1")}</p>
				<p>{t("p2")}</p>
				<p>{t("p3")}</p>
				<Link href="/about" className={ui.ghost}>
					{t("more")}
				</Link>
			</div>
			<dl className={styles.facts}>
				{FACTS.map((fact) => (
					<div key={fact}>
						<dt>{t(`facts.${fact}.label`)}</dt>
						<dd>{t(`facts.${fact}.value`, { years })}</dd>
					</div>
				))}
			</dl>
		</section>
	);
}
