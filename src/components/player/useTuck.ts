import { useEffect, useState, type RefObject } from "react";

const FIELDS = "input, select, textarea";
/** Também desvia do texto corrido, para não atrapalhar a leitura. */
const CONTROLS = `main :is(a, button, ${FIELDS}, p, h3, dt)`;
const EVERY = 120;
/** O disco sai na hora e só volta com a área livre por um instante. */
const RETURN_AFTER = 350;

interface Area {
	left: number;
	right: number;
	top: number;
	bottom: number;
}

const touches = (area: Area) => (element: Element) => {
	const box = element.getBoundingClientRect();
	return (
		box.width > 0 &&
		box.right > area.left &&
		box.left < area.right &&
		box.bottom > area.top &&
		box.top < area.bottom
	);
};

/**
 * Diz o que ficaria em cima de um botão, link, campo ou texto da página: `tucked`
 * recolhe o disco para a margem e `crowded` fecha a cápsula. Também recolhe no
 * celular enquanto a pessoa digita.
 */
export function useTuck(
	player: RefObject<HTMLElement | null>,
	disc: RefObject<HTMLElement | null>,
	capsule: RefObject<HTMLElement | null>
) {
	const [state, setState] = useState({ tucked: false, crowded: false });

	useEffect(() => {
		let timer: ReturnType<typeof setTimeout> | undefined;
		let back: ReturnType<typeof setTimeout> | undefined;

		const check = () => {
			timer = undefined;
			if (!player.current || !disc.current || !capsule.current) return;

			// Posição de repouso, sem contar o deslocamento de quando está recolhido.
			const size = disc.current.offsetWidth;
			const edge = parseFloat(getComputedStyle(player.current).right);
			const right = document.documentElement.clientWidth - edge;
			const bottom = window.innerHeight - edge;
			const middle = bottom - size / 2;
			const { offsetWidth, offsetHeight } = capsule.current;

			const controls = [...document.querySelectorAll(CONTROLS)];
			const typing =
				window.innerWidth < 768 && !!document.activeElement?.matches(FIELDS);
			const tucked =
				typing ||
				controls.some(
					touches({ left: right - size, right, top: bottom - size, bottom })
				);
			const crowded =
				tucked ||
				controls.some(
					touches({
						left: right - size - offsetWidth,
						right,
						top: middle - offsetHeight / 2,
						bottom: middle + offsetHeight / 2,
					})
				);

			clearTimeout(back);
			setState((now) => {
				const next = { tucked: tucked || now.tucked, crowded: crowded || now.crowded };
				return next.tucked === now.tucked && next.crowded === now.crowded ? now : next;
			});
			back = setTimeout(
				() =>
					setState((now) =>
						now.tucked === tucked && now.crowded === crowded ? now : { tucked, crowded }
					),
				RETURN_AFTER
			);
		};
		const schedule = () => {
			timer ??= setTimeout(check, EVERY);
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
			clearTimeout(back);
			window.removeEventListener("scroll", schedule);
			window.removeEventListener("resize", schedule);
			document.removeEventListener("focusin", schedule);
			document.removeEventListener("focusout", schedule);
			observer.disconnect();
		};
	}, [capsule, disc, player]);

	return state;
}
