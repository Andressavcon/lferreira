const TARGET_FPS = 45;
const FRAMES = 40;
const STEPS = [1, 0.75, 0.55];

/**
 * Mede os quadros por segundo e baixa a resolução quando ficam abaixo da meta.
 * Se baixar não ajudar (modo de economia de energia, por exemplo), desfaz e
 * para de tentar.
 */
export function createQualityGuard(apply: (quality: number) => void) {
	let step = 0;
	let frames = 0;
	let elapsed = 0;
	let before = 0;
	let settled = false;
	let fps = 0;

	return {
		tick(seconds: number) {
			// Pausas longas são da aba ou da rolagem, não do desenho.
			if (seconds > 0.25) return;
			frames++;
			elapsed += seconds;
			if (frames < FRAMES) return;

			fps = frames / elapsed;
			frames = 0;
			elapsed = 0;
			if (settled) return;

			if (before && fps < before * 1.1) {
				step--;
				settled = true;
				apply(STEPS[step]);
				return;
			}
			before = 0;

			if (fps < TARGET_FPS && step < STEPS.length - 1) {
				before = fps;
				step++;
				apply(STEPS[step]);
			}
		},
		read: () => ({ fps: Math.round(fps), quality: STEPS[step] }),
	};
}
