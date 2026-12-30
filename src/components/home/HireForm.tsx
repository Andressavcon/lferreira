"use client";

import { useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import ui from "@/components/ui/ui.module.css";
import { artist } from "@/content/artist";
import { formatDay, whatsappUrl } from "@/lib/utils";
import { Link } from "@/navigation";
import styles from "./Hire.module.css";

const TYPES = ["club", "festival", "private", "brand"] as const;

/** Monta a mensagem do WhatsApp, que aparece na tela antes do envio. */
export default function HireForm() {
	const t = useTranslations("home.hire");
	const locale = useLocale();
	const send = useRef<HTMLAnchorElement>(null);
	const [city, setCity] = useState("");
	const [date, setDate] = useState("");
	const [type, setType] = useState<(typeof TYPES)[number]>("club");

	const message = t("message", {
		city: city.trim() || t("anyCity"),
		hasDate: date ? "yes" : "no",
		date: formatDay(date, locale),
		type,
	});

	return (
		<form
			data-tone="light"
			className={styles.form}
			onSubmit={(event) => {
				event.preventDefault();
				send.current?.click();
			}}
		>
			<p className={styles.lead}>{t("lead")}</p>
			<div>
				<div className={styles.fields}>
					<label className={ui.field}>
						{t("city")}
						<input
							value={city}
							maxLength={80}
							autoComplete="off"
							placeholder={t("cityExample")}
							onChange={(event) => setCity(event.target.value)}
						/>
					</label>
					<label className={ui.field}>
						{t("date")}
						<input
							type="date"
							value={date}
							onChange={(event) => setDate(event.target.value)}
						/>
					</label>
					<label className={ui.field}>
						{t("type")}
						<select
							value={type}
							onChange={(event) => setType(event.target.value as typeof type)}
						>
							{TYPES.map((value) => (
								<option key={value} value={value}>
									{t(`types.${value}`)}
								</option>
							))}
						</select>
					</label>
				</div>
				<p className={styles.preview}>{t("preview")}</p>
				<p className={styles.message}>{message}</p>
				<a
					ref={send}
					href={whatsappUrl(message)}
					target="_blank"
					rel="noopener noreferrer"
					className={`${ui.button} ${styles.send}`}
				>
					{t("send")}
				</a>
				<p className={styles.other}>
					{t.rich("other", {
						mail: () => <a href={`mailto:${artist.email}`}>{artist.email}</a>,
						form: (text) => <Link href="/contact">{text}</Link>,
					})}
				</p>
			</div>
		</form>
	);
}
