export interface Release {
	slug: string;
	title: string;
	artists: string[];
	/** Id da faixa no Spotify. */
	spotify: string;
	/** Sem capa, a tela mostra o símbolo do A. */
	cover?: string;
	/** Sem BPM, o túnel só acelera, sem pulso. */
	bpm?: number;
	/** Chave do texto em messages, dentro de music.descriptions. */
	description?: string;
	links?: { youtube?: string; deezer?: string; apple?: string };
}

/** Para trocar a faixa em destaque, mude só este slug. */
export const FEATURED_SLUG = "voyage-voyage";

// É uma seleção, na ordem escolhida pelo artista. Não é um ranking.
// TODO: BPM de todas as faixas.
// TODO: capas em alta. Só Kiss of Life tem; as outras têm 300x300.
// TODO: capas de Anymore, Corner of the Room, Don't Wanna Be e Something.
export const releases: Release[] = [
	{
		slug: "voyage-voyage",
		title: "Voyage, Voyage",
		artists: ["LFERREIRA", "Sevek"],
		spotify: "3omOMTzgTLtaX8DO9fOpVn",
		cover: "/media/music/voyage.jpg",
		description: "voyage",
		links: {
			youtube: "https://www.youtube.com/watch?v=JbYt5nzMPQE",
			deezer: "https://link.deezer.com/s/321cg0iFO9xwUBaBcQeVe",
			apple:
				"https://music.apple.com/br/album/voyage-voyage-feat-lucas-belgrado-single/1574869416",
		},
	},
	{
		slug: "kiss-of-life",
		title: "Kiss of Life",
		artists: ["LFERREIRA", "Madcash"],
		spotify: "2LIukZT07bJ6dbLI6xHpu5",
		cover: "/media/music/kiss-of-life.jpg",
		description: "kiss",
		links: { deezer: "https://link.deezer.com/s/32gzufPGz7h5utUebxkJk" },
	},
	{
		slug: "quem-nao-quer-sou-eu",
		title: "Quem não quer sou eu (Remix)",
		artists: ["LFERREIRA"],
		spotify: "6UiROgRT3ElcYoqcjpxLUY",
		cover: "/media/music/quem-nao-quer-sou-eu.jpg",
		description: "quem",
		links: {
			youtube: "https://www.youtube.com/watch?v=Lm25vnoC9CY",
			deezer: "https://link.deezer.com/s/321cfzzO7HRk6LWMrfvkw",
			apple:
				"https://music.apple.com/br/album/quem-n%C3%A3o-quer-sou-eu-remix-single/1772951149",
		},
	},
	{
		slug: "anymore",
		title: "Anymore",
		artists: ["LFERREIRA", "Sevek"],
		spotify: "0dFJS4z9vWaMZGqNHFknsI",
	},
	{
		slug: "dimensions",
		title: "Dimensions",
		artists: ["LFERREIRA"],
		spotify: "6iEPIf0wfDQIG5D7pepPuo",
		cover: "/media/music/dimensions.jpg",
		description: "dimensions",
		links: {
			youtube: "https://www.youtube.com/watch?v=waYYxX_AuBg",
			deezer: "https://link.deezer.com/s/321cgPdLstg9WUEj5QpIS",
			apple: "https://music.apple.com/br/album/dimensions-single/1811406793",
		},
	},
	{
		slug: "corner-of-the-room",
		title: "Corner of the Room",
		artists: ["LFERREIRA", "Zandonai"],
		spotify: "5Ev5jKvS47mqYgRWkxIwRJ",
	},
	{
		slug: "dont-wanna-be",
		title: "Don't Wanna Be",
		artists: ["LFERREIRA", "Fred Taboada"],
		spotify: "2OBEkfcNhSzM3U0W5vs6GD",
	},
	{
		slug: "something",
		title: "Something",
		artists: ["LFERREIRA", "Zandonai"],
		spotify: "7KfU7xwn48NocZPJI5mADV",
	},
	{
		slug: "coffee-date",
		title: "Coffee Date",
		artists: ["LFERREIRA"],
		spotify: "3MlkLTxuClFvq0DHcz86ho",
		cover: "/media/music/coffee.jpg",
		description: "coffee",
		links: {
			youtube: "https://www.youtube.com/watch?v=E7ivxhoV04g",
			deezer: "https://link.deezer.com/s/321cgpVNn7WL45ADTN65c",
			apple: "https://music.apple.com/br/album/coffee-date-single/1851217642",
		},
	},
];

export const trackUrl = (release: Release) =>
	`https://open.spotify.com/track/${release.spotify}`;
