export interface Video {
	id: string;
	title: string;
	place?: string;
	date: string;
	detail?: { pt: string; en: string };
	cover: string;
}

// TODO: data exata do Closing Summer 2026 (set de Carnaval).
// TODO: local e dia de The journey of a thousand miles #01.
export const videos: Video[] = [
	{
		id: "Q76gwsxDUvE",
		title: "Closing Summer 2026",
		place: "Balneário Camboriú/SC",
		date: "2026",
		detail: { pt: "Set de Carnaval", en: "Carnival set" },
		cover: "/media/closing-summer-2026.jpg",
	},
	{
		id: "F1pv8BuNhHQ",
		title: "LFERREIRA & Convidados",
		place: "Engenho, Pelotas/RS",
		date: "2022-07-09",
		cover: "/media/gallery/10.jpg",
	},
	{
		id: "IxxHwH2inds",
		title: "Sixx House",
		place: "São José/SC",
		date: "2024-11-08",
		cover: "/media/sets/set04.jpg",
	},
	{
		id: "RsAV4uV_mgw",
		title: "ATL DJ Weekend",
		place: "Rádio Atlântida",
		date: "2021-02-05",
		detail: { pt: "100% autoral", en: "100% original music" },
		cover: "/media/sets/set03.jpg",
	},
	{
		id: "Cu0vKVyo1CI",
		title: "The journey of a thousand miles #01",
		date: "2021-04",
		cover: "/media/gallery/9.jpg",
	},
];

function formatVideoDate(date: string, locale: string, full = false) {
	if (date.length === 4) return date;

	return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : locale, {
		day: full && date.length > 7 ? "numeric" : undefined,
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	}).format(new Date(date));
}

export const videoItem = (video: Video, locale: string, fullDate = false) => ({
	id: video.id,
	title: video.title,
	cover: video.cover,
	info: [
		video.detail?.[locale as "pt" | "en"],
		video.place,
		formatVideoDate(video.date, locale, fullDate),
	]
		.filter(Boolean)
		.join(", "),
});

export type VideoItem = ReturnType<typeof videoItem>;
