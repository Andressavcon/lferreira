import { FRAGMENT, UNIFORMS, VERTEX, type UniformName } from "./shader";

export type FrameValues = Record<
	Exclude<UniformName, "uSize" | "uPointer" | "uDpr" | "uLogo">,
	number
> & { pointer: [number, number] };

export interface Renderer {
	canvas: HTMLCanvasElement;
	resize: () => void;
	/** 1 é a qualidade cheia. */
	setQuality: (quality: number) => void;
	draw: (values: FrameValues) => void;
	dispose: () => void;
}

const MAX_DPR = 1.5;
const LOGO = "/img/logo/lferreira.svg";

async function logoTexture() {
	const image = new Image();
	image.src = LOGO;
	await image.decode();

	const canvas = document.createElement("canvas");
	canvas.width = 2048;
	canvas.height = 400;
	const context = canvas.getContext("2d")!;
	context.fillRect(0, 0, 2048, 400);
	context.drawImage(image, 60, 64, 1928, 272);
	return canvas;
}

async function compile(gl: WebGL2RenderingContext) {
	const program = gl.createProgram();
	for (const [type, source] of [
		[gl.VERTEX_SHADER, VERTEX],
		[gl.FRAGMENT_SHADER, FRAGMENT],
	] as const) {
		const shader = gl.createShader(type)!;
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		gl.attachShader(program, shader);
		gl.deleteShader(shader);
	}
	gl.linkProgram(program);

	// Com a extensão, a placa compila sem travar a página enquanto isso.
	const parallel = gl.getExtension("KHR_parallel_shader_compile");
	while (
		parallel &&
		!gl.isContextLost() &&
		!gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)
	) {
		await new Promise((resolve) => setTimeout(resolve, 16));
	}

	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
		throw new Error(gl.getProgramInfoLog(program) ?? "O shader não compilou");
	}
	return program;
}

/** Devolve null quando o navegador não tem WebGL2. */
export async function createRenderer(host: HTMLElement): Promise<Renderer | null> {
	// O canvas nasce aqui, e não no JSX, porque um contexto liberado não volta.
	const canvas = document.createElement("canvas");
	const gl = canvas.getContext("webgl2", {
		alpha: true,
		premultipliedAlpha: true,
		antialias: false,
		depth: false,
		stencil: false,
	});
	if (!gl) return null;

	const program = await compile(gl);
	const texture = gl.createTexture();
	gl.useProgram(program);
	gl.bindTexture(gl.TEXTURE_2D, texture);
	gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, await logoTexture());
	gl.generateMipmap(gl.TEXTURE_2D);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

	const at = Object.fromEntries(
		UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)])
	) as Record<UniformName, WebGLUniformLocation | null>;
	gl.uniform1i(at.uLogo, 0);

	let quality = 1;
	let dpr = 1;

	const resize = () => {
		dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR) * quality;
		const width = Math.round(host.clientWidth * dpr);
		const height = Math.round(host.clientHeight * dpr);
		if (!width || !height || (canvas.width === width && canvas.height === height)) return;
		canvas.width = width;
		canvas.height = height;
		gl.viewport(0, 0, width, height);
	};

	return {
		canvas,
		resize,
		setQuality(next) {
			quality = next;
			resize();
		},
		draw({ pointer, ...values }) {
			gl.uniform2f(at.uSize, canvas.width, canvas.height);
			gl.uniform2f(at.uPointer, ...pointer);
			gl.uniform1f(at.uDpr, dpr);
			for (const name in values) {
				gl.uniform1f(at[name as UniformName], values[name as keyof typeof values]);
			}
			gl.drawArrays(gl.TRIANGLES, 0, 3);
		},
		dispose() {
			gl.deleteTexture(texture);
			gl.deleteProgram(program);
			gl.getExtension("WEBGL_lose_context")?.loseContext();
			canvas.remove();
		},
	};
}
