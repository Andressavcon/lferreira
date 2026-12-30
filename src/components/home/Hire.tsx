import { useTranslations } from "next-intl";
import { screenPhotoBlur } from "@/lib/screenPhoto";
import ScreenPhoto from "@/components/ui/ScreenPhoto";
import HireForm from "./HireForm";
import Rings from "./Rings";
import styles from "./Hire.module.css";

export default function Hire() {
	const t = useTranslations("home.hire");

	return (
		<section data-tone="dark" className={styles.hire}>
			{/* O link Contratar para aqui, com a pista aberta e a frase já visível. */}
			<span id="contratar" className={styles.anchor} />
			<Rings title={t("title")}>
				<ScreenPhoto name="contratar" alt={t("photo")} blur={screenPhotoBlur("contratar")} />
			</Rings>
			<div className={styles.room} />
			<HireForm />
		</section>
	);
}
