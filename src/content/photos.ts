import media from "./media.json";

export interface Photo {
	src: string;
	width: number;
	height: number;
	blurDataURL: string;
	alt: `gallery.photos.${number}` | `gallery.party.${number}`;
}

const stage = (id: number): Photo => {
	const src = `/media/gallery/${id}.jpg` as keyof typeof media;
	return { src, ...media[src], alt: `gallery.photos.${id}` };
};

const party = (id: number): Photo => {
	const src = `/media/convidados/${id}.jpg` as keyof typeof media;
	return { src, ...media[src], alt: `gallery.party.${id}` };
};

export type Layout = "left" | "right" | "thirds" | "halves" | "tall";

export const gallery: { layout: Layout; photos: Photo[] }[] = [
	{ layout: "left", photos: [stage(1), stage(18), stage(2)] },
	{ layout: "thirds", photos: [stage(14), stage(19), stage(7)] },
	{ layout: "right", photos: [stage(3), stage(5), stage(10)] },
	{ layout: "halves", photos: [party(2), party(7)] },
	{ layout: "tall", photos: [stage(4), party(11)] },
	{ layout: "left", photos: [party(13), stage(9), stage(8)] },
	{ layout: "right", photos: [stage(15), party(10), stage(11)] },
	{ layout: "halves", photos: [party(12), stage(20)] },
	{ layout: "thirds", photos: [stage(6), stage(17), party(3)] },
	{ layout: "left", photos: [stage(16), party(8), party(15)] },
	{ layout: "right", photos: [party(6), party(4), stage(13)] },
	{ layout: "halves", photos: [party(5), stage(12)] },
];

export const stripPhotos: Photo[][] = [
	[stage(2), stage(4), stage(14), party(4), stage(5), party(7)],
	[party(5), stage(9), stage(3), stage(20), stage(18), party(10)],
];
