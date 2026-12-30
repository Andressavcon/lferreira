import Image from "next/image";
import { useTranslations } from "next-intl";
import { stripPhotos } from "@/content/photos";
import { Link } from "@/navigation";
import ui from "@/components/ui/ui.module.css";
import Film from "./Film";
import styles from "./OnTheFloor.module.css";

export default function OnTheFloor() {
	const t = useTranslations();

	return (
		<section id="fotos" data-tone="dark" className={styles.strip}>
			<div className={`${ui.head} ${styles.head}`}>
				<h2 className={ui.title}>{t("home.floor.title")}</h2>
				<Link href="/gallery" className={`${ui.button} ${ui.onDark}`}>
					{t("home.floor.all")}
				</Link>
			</div>
			<Film>
				{stripPhotos.map((row, index) => (
					<div key={index} className={styles.film}>
						{row.map(({ src, width, height, blurDataURL, alt }) => (
							<Image
								key={src}
								src={src}
								alt={t(alt)}
								width={width}
								height={height}
								sizes="(max-width: 700px) 285px, (max-width: 1590px) 41vw, 645px"
								style={{ backgroundImage: `url(${blurDataURL})` }}
							/>
						))}
					</div>
				))}
			</Film>
		</section>
	);
}
