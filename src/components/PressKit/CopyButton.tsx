"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import ui from "@/components/ui/ui.module.css";

// O navegador interno de alguns aplicativos não tem a API de área de transferência.
function copyWithSelection(text: string) {
	const area = document.createElement("textarea");
	area.value = text;
	area.readOnly = true;
	area.style.cssText = "position:fixed;top:0;opacity:0";
	document.body.append(area);
	area.select();
	const copied = document.execCommand("copy");
	area.remove();
	if (!copied) throw new Error("copy");
}

export default function CopyButton({ text }: { text: string }) {
	const t = useTranslations("presskit");
	const [status, setStatus] = useState<"copy" | "copied" | "copyError">("copy");

	useEffect(() => {
		if (status === "copy") return;
		const timer = setTimeout(() => setStatus("copy"), 4000);
		return () => clearTimeout(timer);
	}, [status]);

	return (
		<button
			type="button"
			className={ui.button}
			onClick={async (event) => {
				const button = event.currentTarget;
				try {
					await navigator.clipboard.writeText(text).catch(() => copyWithSelection(text));
					setStatus("copied");
				} catch {
					try {
						copyWithSelection(text);
						setStatus("copied");
					} catch {
						setStatus("copyError");
					}
				}
				button.focus();
			}}
		>
			<span role="status">{t(status)}</span>
		</button>
	);
}
