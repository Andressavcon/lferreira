"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { pageArrived } from "@/lib/pageTransition";

export default function PageArrival() {
	const pathname = usePathname();

	useLayoutEffect(pageArrived, [pathname]);

	return null;
}
