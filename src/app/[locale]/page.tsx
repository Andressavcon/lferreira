import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import { artist, SITE_URL } from "@/content/artist";
import { pageMetadata, type PageProps } from "@/lib/seo";
import { Link } from "@/navigation";
import styles from "./page.module.css";

export const generateMetadata = pageMetadata("home");

const musicGroup = {
	"@context": "https://schema.org",
	"@type": "MusicGroup",
	name: artist.name,
	url: SITE_URL,
	logo: `${SITE_URL}/img/logo/lferreira.svg`,
	image: `${SITE_URL}/media/gallery/1.jpg`,
	foundingDate: artist.foundedIn,
	member: { "@type": "Person", name: artist.person },
	sameAs: Object.values(artist.links),
};

export default async function Home({ params }: PageProps) {
	setRequestLocale((await params).locale);
	const t = await getTranslations("home");

	return (
		<main className={styles.hero}>
			<JsonLd data={musicGroup} />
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
