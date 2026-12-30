"use client";

import { useState } from "react";
import axios from "axios";
import { useTranslations } from "next-intl";
import ui from "@/components/ui/ui.module.css";
import { formatInstagram, formatPhone } from "@/lib/utils";
import styles from "./ProductDialog.module.css";

const TYPES = ["whatsapp", "email", "instagram"] as const;
type ContactType = (typeof TYPES)[number];
type Status = "idle" | "loading" | "success" | "error";

const FORMAT: Record<ContactType, (value: string) => string> = {
	whatsapp: formatPhone,
	instagram: formatInstagram,
	email: (value) => value,
};

interface InterestFormProps {
	product: string;
	sizes: string[];
}

export default function InterestForm({ product, sizes }: InterestFormProps) {
	const t = useTranslations("shop.modal");
	const privacy = useTranslations()("privacy");
	const [name, setName] = useState("");
	const [contactType, setContactType] = useState<ContactType>("whatsapp");
	const [contact, setContact] = useState("");
	const [size, setSize] = useState<string | null>(null);
	const [status, setStatus] = useState<Status>("idle");

	async function handleSubmit(event: React.FormEvent) {
		event.preventDefault();
		setStatus("loading");

		try {
			const url = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;
			if (!url) throw new Error("NEXT_PUBLIC_GOOGLE_SCRIPT_URL não definida");

			await axios.post(
				url,
				JSON.stringify({ product, name, contactType, contact, size }),
				{ headers: { "Content-Type": "text/plain;charset=utf-8" } }
			);
			setStatus("success");
		} catch {
			setStatus("error");
		}
	}

	if (status === "success") {
		return (
			<div role="status">
				<p className={styles.thanks}>{t("successTitle")}</p>
				<p>{t("successDescription")}</p>
			</div>
		);
	}

	return (
		<>
			<p>{t("description")}</p>
			<form onSubmit={handleSubmit}>
				<label className={ui.field}>
					{t("name")}
					<input
						autoComplete="name"
						required
						value={name}
						onChange={(event) => setName(event.target.value)}
					/>
				</label>

				<fieldset className={ui.choices}>
					<legend>{t("contactTypeLabel")}</legend>
					{TYPES.map((type) => (
						<label key={type}>
							<input
								type="radio"
								name="contactType"
								checked={contactType === type}
								onChange={() => {
									setContactType(type);
									setContact("");
								}}
							/>
							<span>{t(type)}</span>
						</label>
					))}
				</fieldset>

				<label className={ui.field}>
					{t(`contact.${contactType}`)}
					<input
						type={{ email: "email", whatsapp: "tel", instagram: "text" }[contactType]}
						autoComplete={{ email: "email", whatsapp: "tel-national", instagram: "off" }[contactType]}
						required
						value={contact}
						maxLength={{ email: 254, whatsapp: 15, instagram: 31 }[contactType]}
						placeholder={t(`example.${contactType}`)}
						pattern={
							contactType === "email"
								? "^[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}$"
								: undefined
						}
						title={contactType === "email" ? t("emailHint") : undefined}
						onChange={(event) => setContact(FORMAT[contactType](event.target.value))}
					/>
				</label>

				<fieldset className={ui.choices}>
					<legend>{t("sizeLabel")}</legend>
					{sizes.map((value) => (
						<label key={value}>
							<input
								type="radio"
								name="size"
								checked={size === value}
								onChange={() => setSize(value)}
							/>
							<span>{value}</span>
						</label>
					))}
				</fieldset>

				<button
					type="submit"
					disabled={status === "loading"}
					className={`${ui.button} ${styles.submit}`}
				>
					{status === "loading" ? t("submitting") : t("submitButton")}
				</button>
				<p className={ui.note}>{privacy}</p>
				<p role="alert">{status === "error" && t("errorMessage")}</p>
			</form>
		</>
	);
}
