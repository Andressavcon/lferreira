"use client";

import type { ComponentProps } from "react";
import { useReducedMotion } from "@/lib/motion";
import { turnPage } from "@/lib/pageTransition";
import { Link, usePathname, useRouter } from "@/navigation";

type PageLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

export default function PageLink({ href, locale, ...props }: PageLinkProps) {
	const router = useRouter();
	const pathname = usePathname();
	const reduced = useReducedMotion();
	const samePage = !locale && (href.split("#")[0] || "/") === pathname;

	return (
		<Link
			{...props}
			href={href}
			locale={locale}
			onNavigate={(event) => {
				if (reduced || samePage) return;
				event.preventDefault();
				turnPage(() => router.push(href, { locale }));
			}}
		/>
	);
}
