import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export const formatVideoDate = (
	monthKeys: { [key: string]: string },
	dateStr: string,
	t: (key: string) => string,
) => {
	const [month, year] = dateStr.split(".");
	const monthKey = monthKeys[month];

	return `${t(`month.${monthKey}`)} ${year}`;
};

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