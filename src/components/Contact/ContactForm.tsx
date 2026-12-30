"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import ui from "@/components/ui/ui.module.css";
import { artist } from "@/content/artist";
import { EMAIL_PATTERN } from "@/lib/utils";
import styles from "./Contact.module.css";

const ENDPOINT = "https://formspree.io/f/xzdpopkq";
const TIMEOUT = 20_000;
const SUBJECTS = ["fan", "musician", "booking", "press", "other"] as const;
const EMPTY = { name: "", email: "", whatsapp: "", subject: "", message: "" };

type Field = keyof typeof EMPTY;
type Errors = Partial<Record<Field, "required" | "invalidEmail">>;

const REQUIRED: Field[] = ["name", "email", "subject", "message"];

function validate(data: typeof EMPTY) {
	const errors: Errors = {};
	for (const field of REQUIRED) if (!data[field].trim()) errors[field] = "required";
	if (!errors.email && !new RegExp(EMAIL_PATTERN).test(data.email.trim()))
		errors.email = "invalidEmail";
	return errors;
}

async function send({ whatsapp, ...data }: typeof EMPTY) {
	const abort = new AbortController();
	const timer = setTimeout(() => abort.abort(), TIMEOUT);
	try {
		const response = await fetch(ENDPOINT, {
			method: "POST",
			headers: { "Content-Type": "application/json", Accept: "application/json" },
			body: JSON.stringify({
				...data,
				email: data.email.trim(),
				...(whatsapp.trim() && { whatsapp: whatsapp.trim() }),
			}),
			signal: abort.signal,
		});
		if (!response.ok) throw new Error(`Formspree ${response.status}`);
	} finally {
		clearTimeout(timer);
	}
}

export default function ContactForm() {
	const t = useTranslations("contact");
	const privacy = useTranslations()("privacy");
	const thanks = useRef<HTMLParagraphElement>(null);
	const [data, setData] = useState(EMPTY);
	const [errors, setErrors] = useState<Errors>({});
	const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

	useEffect(() => {
		if (status === "success") thanks.current?.focus();
	}, [status]);

	async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (status === "loading") return;

		const found = validate(data);
		setErrors(found);
		const first = REQUIRED.find((field) => found[field]);
		if (first) {
			setStatus("idle");
			(event.currentTarget.elements.namedItem(first) as HTMLElement).focus();
			return;
		}

		setStatus("loading");
		try {
			await send(data);
			setData(EMPTY);
			setStatus("success");
		} catch {
			setStatus("error");
		}
	}

	if (status === "success") {
		return (
			<div className={styles.sent}>
				<p ref={thanks} tabIndex={-1} role="status" className={styles.thanks}>
					{t("messageSuccess")}
				</p>
				<p>{t("successDetail")}</p>
				<button
					type="button"
					className={`${ui.ghost} ${styles.again}`}
					onClick={() => setStatus("idle")}
				>
					{t("again")}
				</button>
			</div>
		);
	}

	const control = (name: Field) => ({
		name,
		value: data[name],
		"aria-required": REQUIRED.includes(name),
		"aria-invalid": !!errors[name],
		"aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
		onChange: (
			event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
		) => {
			setData({ ...data, [name]: event.target.value });
			setErrors({ ...errors, [name]: undefined });
		},
	});
	const error = (name: Field) =>
		errors[name] && (
			<span id={`contact-${name}-error`} className={ui.error}>
				{t(`errors.${errors[name]}`)}
			</span>
		);

	return (
		<form noValidate onSubmit={handleSubmit}>
			<label className={ui.field}>
				{t("name")}
				<input type="text" autoComplete="name" maxLength={120} {...control("name")} />
				{error("name")}
			</label>
			<div className={styles.pair}>
				<label className={ui.field}>
					{t("email")}
					<input
						type="email"
						autoComplete="email"
						maxLength={254}
						placeholder={t("emailExample")}
						{...control("email")}
					/>
					{error("email")}
				</label>
				<label className={ui.field}>
					{t("whatsapp")}
					<input type="tel" autoComplete="tel" maxLength={30} {...control("whatsapp")} />
				</label>
			</div>
			<label className={ui.field}>
				{t("options.title")}
				<select {...control("subject")}>
					<option value="" disabled>
						{t("options.choose")}
					</option>
					{/* O valor é o texto traduzido: é assim que o Formspree já recebe. */}
					{SUBJECTS.map((subject) => (
						<option key={subject} value={t(`options.${subject}`)}>
							{t(`options.${subject}`)}
						</option>
					))}
				</select>
				{error("subject")}
			</label>
			<label className={ui.field}>
				{t("message")}
				<textarea rows={6} maxLength={5000} {...control("message")} />
				{error("message")}
			</label>
			<button
				type="submit"
				aria-disabled={status === "loading"}
				className={`${ui.button} ${styles.send}`}
			>
				{t(status === "loading" ? "sending" : "send")}
			</button>
			<div role="alert">
				{status === "error" && (
					<p className={styles.failed}>
						{t.rich("messageError", {
							mail: () => <a href={`mailto:${artist.email}`}>{artist.email}</a>,
						})}
					</p>
				)}
			</div>
			<p className={ui.note}>{privacy}</p>
		</form>
	);
}
