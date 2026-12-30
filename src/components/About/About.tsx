import Image from "next/image";
import { useTranslations } from "next-intl";
import page from "@/components/ui/page.module.css";
import ui from "@/components/ui/ui.module.css";
import { artist } from "@/content/artist";
import media from "@/content/media.json";
import Link from "@/components/ui/PageLink";
import styles from "./About.module.css";

const PORTRAIT = "/media/about-portrait.jpg";
const YEARS = ["2016", "2018", "2019", "2021", "2022", "2024", "2025", "2026"] as const;
const CHARTS = ["dimensions", "backing"] as const;

export default function About() {
	const t = useTranslations("about");
	const alt = useTranslations("home.about")("portrait");
	const { width, height, blurDataURL } = media[PORTRAIT];

	return (
		<main data-page>
			<section data-tone="dark" className={`${page.page} ${styles.intro}`}>
				<h1 className={ui.title}>{t("title")}</h1>
				<Image
					src={PORTRAIT}
					alt={alt}
					width={width}
					height={height}
					priority
					sizes="(max-width: 899px) 100vw, 45vw"
					style={{ backgroundImage: `url(${blurDataURL})` }}
				/>
				<div className={styles.lead}>
					<p>{t("lead")}</p>
					<p>{t("more")}</p>
					<Link href="/presskit" className={ui.ghost}>
						{t("presskit")}
					</Link>
				</div>
			</section>

			<section data-tone="light" className={`${styles.section} ${styles.light}`}>
				<h2 className={styles.heading}>{t("yearsTitle")}</h2>
				<dl className={styles.years}>
					{YEARS.map((year) => (
						<div key={year}>
							<dt>{year}</dt>
							<dd>{t(`years.${year}`)}</dd>
						</div>
					))}
				</dl>
			</section>

			<section data-tone="dark" className={styles.section}>
				<h2 className={styles.heading}>{t("stage")}</h2>
				<ul className={styles.names}>
					{artist.stage.map((name) => (
						<li key={name}>{name}</li>
					))}
				</ul>
				<p className={styles.aside}>{t("stageNote")}</p>

				<div className={styles.rest}>
					<div>
						<h2 className={styles.heading}>{t("radio")}</h2>
						<p>{t("radioText")}</p>
						<ul>
							{artist.radios.map(({ name, country }) => (
								<li key={name}>
									{name}, {t(`countries.${country}`)}
								</li>
							))}
						</ul>
					</div>
					<div>
						<h2 className={styles.heading}>{t("charts")}</h2>
						{CHARTS.map((chart) => (
							<p key={chart}>{t(`chartsText.${chart}`)}</p>
						))}
					</div>
					<div>
						<h2 className={styles.heading}>{t("labels")}</h2>
						<ul>
							{artist.labels.map((label) => (
								<li key={label}>{label}</li>
							))}
						</ul>
					</div>
				</div>
			</section>
		</main>
	);
}
