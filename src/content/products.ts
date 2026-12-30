type Localized = { pt: string; en: string };

export interface Product {
	slug: string;
	name: Localized;
	/** Sem foto ou vídeo real, o produto não aparece no site. */
	media?: { video?: string; image: string };
	options: { type: "size" | "color" | "quantity"; values: string[] };
	status: "soon" | "available" | "soldOut";
	/** Em reais. */
	price?: number;
	madeToOrder?: boolean;
}

// Incluir um produto é incluir um objeto aqui.
const allProducts: Product[] = [
	{
		slug: "moletom",
		name: { pt: "Moletom LFERREIRA", en: "LFERREIRA Hoodie" },
		media: { video: "/media/moletom.mp4", image: "/media/moletom-poster.jpg" },
		options: { type: "size", values: ["P", "M", "G", "GG"] },
		status: "soon",
	},
	// TODO: fotos do boné (azul e marrom) e da caneca.
	{
		slug: "bone",
		name: { pt: "Boné LFERREIRA", en: "LFERREIRA Cap" },
		options: { type: "color", values: ["azul", "marrom"] },
		status: "available",
		price: 99,
		madeToOrder: true,
	},
	{
		slug: "caneca-10-anos",
		name: { pt: "Caneca edição 10 anos", en: "10-year edition mug" },
		options: { type: "quantity", values: ["1", "2", "4"] },
		status: "available",
		price: 30,
		madeToOrder: true,
	},
];

export const products = allProducts.filter((product) => product.media);
