import Image from "next/image";
import { useTranslations } from "next-intl";
import page from "@/components/ui/page.module.css";
import ui from "@/components/ui/ui.module.css";
import { artist } from "@/content/artist";
import { pressLogos, pressPhotos } from "@/content/press";
import CopyButton from "./CopyButton";
import styles from "./PressKit.module.css";

const PARAGRAPHS = ["p1", "p2", "p3", "p4", "p5", "p6"] as const;
const FORMATS = ["svg", "png"] as const;

export default function PressKit() {
	const t = useTranslations("presskit");
	const describe = useTranslations();
	const long = PARAGRAPHS.map((paragraph) => t(`longText.${paragraph}`));

	return (
		<main data-page data-tone="light" className={`${page.page} ${page.light} ${styles.kit}`}>
			<h1 className={ui.title}>{t("title")}</h1>
			<p className={styles.lead}>{t("lead")}</p>

			<section className={styles.bio}>
				<h2>{t("short")}</h2>
				<div>
					<p>{t("shortText")}</p>
					<CopyButton text={t("shortText")} />
				</div>
			</section>
			<section className={styles.bio}>
				<h2>{t("long")}</h2>
				<div>
					{long.map((paragraph) => (
						<p key={paragraph}>{paragraph}</p>
					))}
					<CopyButton text={long.join("\n\n")} />
				</div>
			</section>

			<section className={styles.block}>
				<h2>{t("photos")}</h2>
				<p>{t("photosNote")}</p>
				<ul className={styles.photos}>
					{pressPhotos.map(({ file, thumb, width, height, mb, blurDataURL, alt }) => (
						<li key={file}>
							<a
								href={file}
								download
								aria-label={t("download", { description: describe(alt) })}
							>
								<Image
									src={thumb}
									alt=""
									width={width}
									height={height}
									sizes="(max-width: 700px) 50vw, 33vw"
									style={{ backgroundImage: `url(${blurDataURL})` }}
								/>
							</a>
							<p>{t("size", { width: `${width}`, height: `${height}`, mb })}</p>
						</li>
					))}
				</ul>
			</section>

			<section className={styles.block}>
				<h2>{t("logo")}</h2>
				<p>{t("logoNote")}</p>
				<ul className={styles.logos}>
					{pressLogos.map(({ name, light }) => (
						<li key={name}>
							<div className={light ? styles.dark : undefined}>
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img src={`/media/press/lferreira-${name}.svg`} alt={t(`logoNames.${name}`)} loading="lazy" />
							</div>
							<p>
								{FORMATS.map((format) => (
									<a
										key={format}
										href={`/media/press/lferreira-${name}.${format}`}
										download
										aria-label={t("downloadLogo", {
											name: t(`logoNames.${name}`),
											format: format.toUpperCase(),
										})}
									>
										{format.toUpperCase()}
									</a>
								))}
							</p>
						</li>
					))}
				</ul>
			</section>

			<p className={styles.contact}>
				{t.rich("contact", {
					mail: () => <a href={`mailto:${artist.email}`}>{artist.email}</a>,
					drive: (text) => (
						<a href={artist.pressKit} target="_blank" rel="noopener noreferrer">
							{text}
						</a>
					),
				})}
			</p>
		</main>
	);
}
