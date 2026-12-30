import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import styles from "./page.module.css";

export default function Home() {
	const t = useTranslations("home");

	return (
		<main className={styles.hero}>
			<video
				className={styles.media}
				autoPlay
				muted
				loop
				playsInline
				poster="/media/home-poster.jpg"
				aria-hidden="true"
			>
				<source
					src="/media/home-mobile.mp4"
					type="video/mp4"
					media="(max-width: 767px)"
				/>
				<source src="/media/home-desktop.mp4" type="video/mp4" />
			</video>
			<div className={styles.overlay} />

			<div className={styles.content}>
				<h1>
					<Image
						src="/img/logo/lferreira.svg"
						alt="LFERREIRA"
						width={320}
						height={80}
						priority
					/>
				</h1>

				<p className={styles.subtitle}>{t("subtitle")}</p>

				<Link href="/contact" className={styles.cta}>
					{t("contact")}
				</Link>
			</div>
		</main>
	);
}
