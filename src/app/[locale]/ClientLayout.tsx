import { Toaster } from "sonner";
import Header from "@/components/header/Header";
import { PlayerProvider } from "@/components/player/PlayerProvider";
import { ScrollToTop } from "@/components/layout/ScrollToTop";

export default function ClientLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<PlayerProvider>
			<Header />
			{children}
			<ScrollToTop />
			<Toaster theme="dark" richColors position="top-center" />
		</PlayerProvider>
	);
}
