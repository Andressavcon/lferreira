import media from "./media.json";
import files from "./press.json";

const PHOTOS = [5, 18, 3, 4, 13, 15, 2, 1] as const;

const pressFile = (file: keyof typeof files) => {
	const { width, height, bytes } = files[file];
	return { file, width, height, mb: Math.round(bytes / 100_000) / 10 };
};

const PORTRAIT = "/media/about-portrait.jpg";

/** `thumb` é a versão leve da página; `file` é a que baixa. */
export const pressPhotos = [
	...PHOTOS.map((id) => ({
		...pressFile(`/media/press/lferreira-${id}.jpg`),
		thumb: `/media/gallery/${id}.jpg`,
		blurDataURL: media[`/media/gallery/${id}.jpg`].blurDataURL,
		alt: `gallery.photos.${id}` as const,
	})),
	{
		...pressFile("/media/press/lferreira-retrato.jpg"),
		thumb: PORTRAIT,
		blurDataURL: media[PORTRAIT].blurDataURL,
		alt: "home.about.portrait" as const,
	},
];

export const pressLogos = [
	{ name: "logo-claro", light: true },
	{ name: "logo-escuro", light: false },
	{ name: "simbolo-claro", light: true },
	{ name: "simbolo-escuro", light: false },
] as const;
