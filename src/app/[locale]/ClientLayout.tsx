import { Toaster } from "sonner";
import Header from "@/components/header/Header";
import { SpotifyProvider } from "@/components/player/SpotifyProvider";
import { ScrollToTop } from "@/components/layout/ScrollToTop";

export default function ClientLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<SpotifyProvider>
			<Header />
			{children}
			<ScrollToTop />
			<Toaster theme="dark" richColors position="top-center" />
		</SpotifyProvider>
	);
}
