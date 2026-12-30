import Footer from "@/components/footer/Footer";
import Header from "@/components/header/Header";
import { PlayerProvider } from "@/components/player/PlayerProvider";

export default function ClientLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<PlayerProvider>
			<Header />
			{children}
			<Footer />
		</PlayerProvider>
	);
}
