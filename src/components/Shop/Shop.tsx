import { useTranslations } from "next-intl";

import BackgroundImage from "../layout/BackgroundImage";
import Container from "../layout/Container";
import { products } from "@/content/products";
import ProductCard from "./ProductCard";

export default function Shop() {
	const tShop = useTranslations("shop");
	const bgImage = "/media/gallery/8.jpg";

	return (
		<main className="relative min-h-svh">
			<BackgroundImage
				src={bgImage}
				imageOpacity={0.4}
				overlayOpacity={0.7}
			/>
			<Container
				title={tShop("title")}
				paddingTop={true}
			>
				<div className="relative z-10 flex flex-col items-start justify-start gap-6 w-full pt-4">
					{products.map((product) => (
						<ProductCard key={product.slug} product={product} />
					))}
				</div>
			</Container>
		</main>
	);
}
