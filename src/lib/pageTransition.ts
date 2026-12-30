const MAX_WAIT = 120;
const DURATION = 160;

let arrived: (() => void) | null = null;
let current = 0;

/** Avisa que a página nova já está na tela. */
export function pageArrived() {
	arrived?.();
	arrived = null;
}

/** Troca de página com View Transitions. Sem suporte, o CSS faz uma entrada simples. */
export function turnPage(navigate: () => void) {
	const root = document.documentElement;
	const turn = ++current;
	const wait = new Promise<void>((resolve) => {
		arrived = resolve;
		setTimeout(resolve, MAX_WAIT);
	});
	const end = () => {
		if (turn === current) delete root.dataset.turning;
	};

	if (!document.startViewTransition) {
		navigate();
		void wait.then(() => {
			root.dataset.turning = "simple";
			setTimeout(end, DURATION);
		});
		return;
	}

	root.dataset.turning = "view";
	const transition = document.startViewTransition(() => {
		navigate();
		return wait;
	});
	transition.ready.catch(() => {});
	transition.finished.then(end, end);
}
