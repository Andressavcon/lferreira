import { useTranslations } from "next-intl";
import { artist } from "@/content/artist";
import styles from "./Footer.module.css";

const NETWORKS = [
	["Instagram", artist.links.instagram],
	["Spotify", artist.links.spotify],
	["YouTube", artist.links.youtube],
	["Apple Music", artist.links.apple],
	["Deezer", artist.links.deezer],
] as const;

export default function Footer() {
	const t = useTranslations("home");

	return (
		<footer data-tone="light" className={styles.footer}>
			<ul>
				{NETWORKS.map(([name, href]) => (
					<li key={name}>
						<a href={href} target="_blank" rel="noopener noreferrer">
							{name}
						</a>
					</li>
				))}
			</ul>
			<p>{t("footer")}</p>
		</footer>
	);
}
