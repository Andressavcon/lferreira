import Image from "next/image";
import { useTranslations } from "next-intl";
import ui from "@/components/ui/ui.module.css";
import { artist } from "@/content/artist";
import media from "@/content/media.json";
import Link from "@/components/ui/PageLink";
import styles from "./Contact.module.css";
import ContactForm from "./ContactForm";

const PHOTO = "/media/gallery/1.jpg";

export default function Contact() {
	const t = useTranslations("contact");

	return (
		<main data-page>
			<div data-tone="dark" className={styles.photo}>
				<Image
					src={PHOTO}
					alt=""
					fill
					priority
					sizes="(max-width: 700px) 130vw, 100vw"
					style={{ backgroundImage: `url(${media[PHOTO].blurDataURL})` }}
				/>
				<h1 className={ui.title}>{t("title")}</h1>
			</div>
			<section data-tone="light" className={styles.contact}>
				<div>
					<p className={styles.lead}>{t("lead")}</p>
					<p className={styles.other}>
						{t.rich("booking", {
							hire: (text) => <Link href="/#contratar">{text}</Link>,
						})}
					</p>
					<p className={styles.other}>
						<a href={`mailto:${artist.email}`}>{artist.email}</a>
						<br />
						{t("base")}
					</p>
				</div>
				<ContactForm />
			</section>
		</main>
	);
}
