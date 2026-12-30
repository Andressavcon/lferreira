import { useTranslations } from "next-intl";
import { Plus } from "lucide-react";

import BackgroundImage from "../layout/BackgroundImage";
import Container from "../layout/Container";

import { artist } from "@/content/artist";
import { FEATURED_SLUG, releases } from "@/content/releases";
import { MusicTimelineItem } from "./MusicTimelineItem";
import { NewMusicHighlight } from "./NewMusicHighlight";

export default function Music() {
	const t = useTranslations("music");
	const featured = releases.find(({ slug }) => slug === FEATURED_SLUG);
	// Até a página ser refeita, só entram as faixas que têm capa e texto.
	const others = releases.filter(
		(release) => release !== featured && release.cover && release.description
	);
	const bgImage = "/media/gallery/20.jpg";

	return (
		<main className="relative min-h-svh">
			<BackgroundImage
				src={bgImage}
				imageOpacity={0.15}
				overlayOpacity={0.4}
				objectPosition="center center"
			/>
			<Container
				title={t("title")}
				paddingTop={true}
			>
				<div className="relative z-10 flex flex-col gap-10 lg:gap-16 items-start pb-24">
					<div className="relative mx-auto w-full max-w-6xl">
						<div className="mb-24">
							{featured && <NewMusicHighlight item={featured} />}
						</div>

						<div className="relative space-y-24 lg:space-y-40">
							<div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-zinc-800 hidden lg:block" />

							{others.map((item, index) => (
								<MusicTimelineItem key={item.slug} item={item} index={index} />
							))}
						</div>
					</div>

					<div className="w-full flex justify-center pt-10 pb-12">
						<a
							href={artist.links.spotify}
							target="_blank"
							rel="noopener noreferrer"
							className="group relative flex items-center gap-4 px-8 py-6 rounded-full bg-white/[0.03] border border-white/10 text-zinc-300 hover:text-white transition-all duration-700"
						>
							<span className="text-[10px] lg:text-xs font-light tracking-[0.3em] uppercase">
								{t("viewMore")}
							</span>
							<div className="relative flex items-center justify-center w-8 h-8 rounded-full border border-white/10 group-hover:border-white/40">
								<Plus
									size={14}
									className="text-zinc-400 group-hover:text-white"
								/>
							</div>
						</a>
					</div>
				</div>
			</Container>
		</main>
	);
}
