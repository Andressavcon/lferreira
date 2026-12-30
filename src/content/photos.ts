import media from "./media.json";

export interface Photo {
	/** O texto alternativo fica em messages, em gallery.photos. */
	id: number;
	src: string;
	width: number;
	height: number;
	blurDataURL: string;
	span: string;
}

const photo = (id: number, span = ""): Photo => {
	const src = `/media/gallery/${id}.jpg` as keyof typeof media;
	return { id, src, span, ...media[src] };
};

const WIDE = "md:col-span-2";
const TALL = "md:row-span-2";
const BIG = `${WIDE} ${TALL}`;

export const photos: Photo[] = [
	photo(1, BIG),
	photo(2),
	photo(3),
	photo(4, TALL),
	photo(5, TALL),
	photo(6),
	photo(7),
	photo(8, WIDE),
	photo(9),
	photo(10),
	photo(11, TALL),
	photo(12),
	photo(13, WIDE),
	photo(14, WIDE),
	photo(15),
	photo(16),
	photo(17),
	photo(18, BIG),
	photo(19),
	photo(20),
];

/** Um texto alternativo por foto: gallery.photos ou home.floor.photos. */
type StripPhoto = Omit<Photo, "id" | "span"> & {
	alt: `gallery.photos.${number}` | `home.floor.photos.${number}`;
};

const fromGallery = (id: number): StripPhoto => {
	const { src, width, height, blurDataURL } = photo(id);
	return { src, width, height, blurDataURL, alt: `gallery.photos.${id}` };
};

const fromParty = (id: 4 | 5 | 7 | 10): StripPhoto => {
	const src = `/media/convidados/${id}.jpg` as const;
	return { src, ...media[src], alt: `home.floor.photos.${id}` };
};

/**
 * As duas fileiras de Na pista. lfereconvidados/2 e 13 ficam de fora: já são a
 * travessia da abertura.
 */
export const stripPhotos: StripPhoto[][] = [
	[fromGallery(2), fromGallery(4), fromGallery(14), fromParty(4), fromGallery(5), fromParty(7)],
	[fromParty(5), fromGallery(9), fromGallery(3), fromGallery(20), fromGallery(18), fromParty(10)],
];
