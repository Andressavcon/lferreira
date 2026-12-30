import Footer from "@/components/footer/Footer";
import Header from "@/components/header/Header";
import PageArrival from "@/components/ui/PageArrival";
import { PlayerProvider } from "@/components/player/PlayerProvider";

export default function ClientLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<PlayerProvider>
			<PageArrival />
			<Header />
			{children}
			<Footer />
		</PlayerProvider>
	);
}
