import { Toaster } from "sonner";
import Header from "@/components/header/Header";
import { ScrollToTop } from "@/components/layout/ScrollToTop";

export default function ClientLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<>
			<Header />
			{children}
			<ScrollToTop />
			<Toaster theme="dark" richColors position="top-center" />
		</>
	);
}
