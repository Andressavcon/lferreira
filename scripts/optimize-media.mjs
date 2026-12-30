// Gera as versões leves das fotos em public/media/ a partir de media-originals/.
// Uso: npm run media (só o que mudou) ou npm run media -- --force (tudo).
// Só escreve os arquivos listados aqui: vídeos, posters e capas que já estão
// em public/media/ nunca são apagados nem sobrescritos.
import { mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ORIGINALS = "media-originals";
const OUT = "public/media";
const MANIFEST = "src/content/media.json";
const PHOTO_MAX = 2560;
const COVER_MAX = 1200;
const force = process.argv.includes("--force");

const inFolder = async (folder, max) =>
	(await readdir(path.join(ORIGINALS, folder))).map((file) => ({
		from: path.join(ORIGINALS, folder, file),
		to: `${folder}/${path.parse(file).name}.jpg`,
		max,
	}));

// O retrato de Sobre vem embutido em base64 dentro do SVG. O corte tira a marca
// de uma festa que fica no rodapé da foto; o original continua inteiro.
const PORTRAIT_CROP = { left: 0, top: 0, width: 1440, height: 1590 };

async function portraitFromSvg(file) {
	const svg = await readFile(file, "utf8");
	const match = svg.match(/data:image\/\w+;base64,([^"]+)/);
	if (!match) throw new Error(`Sem imagem embutida em ${file}`);
	return sharp(Buffer.from(match[1], "base64")).extract(PORTRAIT_CROP).toBuffer();
}

const aboutSvg = path.join(ORIGINALS, "about.svg");
const jobs = [
	...(await inFolder("gallery", PHOTO_MAX)),
	...(await inFolder("sets", PHOTO_MAX)),
	...(await inFolder("music", COVER_MAX)),
	{
		from: path.join(ORIGINALS, "lfereconvidados/4.jpg"),
		to: "travessia.jpg",
		max: PHOTO_MAX,
	},
	{ from: aboutSvg, to: "about.jpg", max: 1920 },
	{ from: aboutSvg, to: "about-portrait.jpg", max: PHOTO_MAX, read: portraitFromSvg },
];

const modified = (file) => stat(file).then((s) => s.mtimeMs, () => 0);

async function run({ from, to, max, read }) {
	const target = path.join(OUT, to);
	if (force || (await modified(target)) < (await modified(from))) {
		await mkdir(path.dirname(target), { recursive: true });
		await sharp(read ? await read(from) : from)
			.rotate()
			.resize({ width: max, height: max, fit: "inside", withoutEnlargement: true })
			.jpeg({ quality: 80, mozjpeg: true })
			.toFile(target);
	}
	const { width, height } = await sharp(target).metadata();
	const tiny = await sharp(target).resize(12, 12, { fit: "inside" }).webp({ quality: 40 }).toBuffer();
	const blurDataURL = `data:image/webp;base64,${tiny.toString("base64")}`;
	return [`/media/${to}`, { width, height, blurDataURL }];
}

const entries = [];
for (let i = 0; i < jobs.length; i += 4) {
	entries.push(...(await Promise.all(jobs.slice(i, i + 4).map(run))));
}
entries.sort(([a], [b]) => a.localeCompare(b, "en", { numeric: true }));
await writeFile(MANIFEST, `${JSON.stringify(Object.fromEntries(entries), null, "\t")}\n`);
console.log(`${entries.length} imagens prontas em ${OUT}`);
