import { readFileSync } from "node:fs";
import path from "node:path";

/** O logo da abertura vai dentro do HTML e aparece sem esperar outro arquivo. */
export function logoDataUri() {
	const svg = readFileSync(
		path.join(process.cwd(), "public/img/logo/lferreira.svg"),
		"utf8"
	);
	return `data:image/svg+xml,${encodeURIComponent(svg.replace(/\s+/g, " "))}`;
}
