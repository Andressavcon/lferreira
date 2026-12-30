import { useEffect, useState } from "react";

const MOBILE = "(max-width: 767px)";
const FIELDS = "input, select, textarea";
const CONTROLS = `main :is(a, button, ${FIELDS})`;
/** Quanto de um botão pode ficar atrás do disco. Em campos, nada. */
const MAX_COVER = 0.3;

/**
 * No celular, recolhe o disco para a borda quando ele ficaria em cima de um
 * botão ou campo, e enquanto a pessoa digita.
 */
export function useTuck(size: number, margin: number) {
	const [tucked, setTucked] = useState(false);

	useEffect(() => {
		const mobile = matchMedia(MOBILE);
		let timer: ReturnType<typeof setTimeout>;

		const check = () => {
			if (!mobile.matches) return setTucked(false);
			if (document.activeElement?.matches(FIELDS)) return setTucked(true);

			const left = document.documentElement.clientWidth - margin - size;
			const top = window.innerHeight - margin - size;
			setTucked(
				[...document.querySelectorAll(CONTROLS)].some((element) => {
					const box = element.getBoundingClientRect();
					const width = Math.min(box.right, left + size) - Math.max(box.left, left);
					const height = Math.min(box.bottom, top + size) - Math.max(box.top, top);
					if (width <= 0 || height <= 0) return false;
					if (element.matches(FIELDS)) return true;
					return (width * height) / (box.width * box.height) > MAX_COVER;
				})
			);
		};
		const schedule = () => {
			clearTimeout(timer);
			timer = setTimeout(check, 120);
		};

		schedule();
		window.addEventListener("scroll", schedule, { passive: true });
		window.addEventListener("resize", schedule);
		document.addEventListener("focusin", schedule);
		document.addEventListener("focusout", schedule);
		// Troca de página e conteúdo que chega depois também mudam o que está embaixo.
		const observer = new ResizeObserver(schedule);
		observer.observe(document.body);

		return () => {
			clearTimeout(timer);
			window.removeEventListener("scroll", schedule);
			window.removeEventListener("resize", schedule);
			document.removeEventListener("focusin", schedule);
			document.removeEventListener("focusout", schedule);
			observer.disconnect();
		};
	}, [margin, size]);

	return tucked;
}
