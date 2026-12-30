import { setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import About from "@/components/home/About";
import Bars from "@/components/home/Bars";
import Dive from "@/components/home/Dive";
import FirstPaint from "@/components/home/FirstPaint";
import Footer from "@/components/home/Footer";
import Hire from "@/components/home/Hire";
import Marquee from "@/components/home/Marquee";
import Music from "@/components/home/Music";
import OnTheFloor from "@/components/home/OnTheFloor";
import Shop from "@/components/home/Shop";
import Videos from "@/components/home/Videos";
import Opening from "@/components/opening/Opening";
import { artist, SITE_URL } from "@/content/artist";
import { logoDataUri } from "@/lib/logo";
import { screenPhotoBlur } from "@/lib/screenPhoto";
import { pageMetadata, type PageProps } from "@/lib/seo";

export const generateMetadata = pageMetadata("home");

const musicGroup = {
	"@context": "https://schema.org",
	"@type": "MusicGroup",
	name: artist.name,
	url: SITE_URL,
	logo: `${SITE_URL}/img/logo/lferreira.svg`,
	image: `${SITE_URL}/media/gallery/1.jpg`,
	foundingDate: artist.foundedIn,
	member: { "@type": "Person", name: artist.person },
	sameAs: Object.values(artist.links),
};

export default async function Home({ params }: PageProps) {
	setRequestLocale((await params).locale);

	return (
		<main data-home>
			<FirstPaint />
			<JsonLd data={musicGroup} />
			<Opening blur={screenPhotoBlur("travessia")} logo={logoDataUri()} />
			<Music />
			<OnTheFloor />
			<Bars />
			<Videos />
			<Marquee />
			<Shop />
			<Dive />
			<About />
			<Hire />
			<Footer />
		</main>
	);
}
