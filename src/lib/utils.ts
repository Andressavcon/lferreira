import { artist } from "@/content/artist";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export const EMAIL_PATTERN =
	"^[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}$";

export function formatPhone(value: string) {
	const digits = value.replace(/\D/g, "").slice(0, 11);

	if (digits.length <= 2) return digits ? `(${digits}` : "";
	if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
	if (digits.length <= 10)
		return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;

	return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
}

export function formatInstagram(value: string) {
    const cleanValue = value.replace(/\s+/g, "").replace(/^@+/, "");
    return cleanValue ? `@${cleanValue}` : "";
}

export const whatsappUrl = (message: string) =>
	`https://wa.me/${artist.whatsapp}?text=${encodeURIComponent(message)}`;

export function formatDay(day: string, locale: string) {
	const date = new Date(day);
	if (!day || Number.isNaN(date.getTime())) return "";

	return new Intl.DateTimeFormat(
		locale === "pt" ? "pt-BR" : "en-GB",
		locale === "pt"
			? { timeZone: "UTC" }
			: { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }
	).format(date);
}
