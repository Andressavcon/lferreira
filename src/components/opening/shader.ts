export const VERTEX = `#version 300 es
void main() {
	vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
	gl_Position = vec4(p * 2. - 1., 0, 1);
}`;

export const UNIFORMS = [
	"uSize",
	"uPointer",
	"uDpr",
	"uTime",
	"uIntro",
	"uFold",
	"uFade",
	"uTunnel",
	"uHole",
	"uOpen",
	"uBeat",
	"uEnergy",
	"uTravel",
	"uPush",
	"uLogo",
] as const;

export type UniformName = (typeof UNIFORMS)[number];

export const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 uSize;     // canvas em pixels
uniform vec2 uPointer;  // mouse em pixels de CSS
uniform float uDpr;
uniform float uTime;
uniform float uIntro;   // 0 só linhas, 1 linhas formando o nome
uniform float uFold;    // linhas retas viram círculos
uniform float uFade;    // círculos afinam até sumir
uniform float uTunnel;  // entrada do túnel
uniform float uHole;    // raio do centro
uniform float uOpen;    // centro transparente
uniform float uBeat;    // pulso no BPM
uniform float uEnergy;  // tocando
uniform float uTravel;  // avanço no túnel
uniform float uPush;    // força do mouse
uniform sampler2D uLogo;
out vec4 color;

const float TAU = 6.2831853;
const vec3 PAPER = vec3(.914, .902, .886);
const vec3 INK = vec3(.043, .043, .047);

float logo(vec2 q, float lod) {
	return textureLod(uLogo, vec2(
		(60. + clamp(q.x, -.031, 1.031) * 1928.) / 2048.,
		(64. + clamp(q.y, -.22, 1.22) * 272.) / 400.
	), lod).r;
}

// O nome repetido em fileiras que correm em sentidos opostos.
vec3 lines(vec2 f, vec2 view, vec2 c, float rad) {
	float W = max(view.x * .86, view.y * .5);
	float rowH = W * .205;
	float y = c.y + rowH * .5;
	float row = floor(y / rowH);
	float even = mod(row, 2.) < 1. ? 1. : 0.;
	float dir = even * 2. - 1.;
	float x = c.x / (W * 1.09) + dir * uTime / 26. + (even > 0. ? .5 : .22);
	vec2 q = vec2(
		(fract(x) - .5) * 1.09 + .5,
		(fract(y / rowH) - .5) * rowH / (W * .1411) + .5
	);

	float e = (.5 + .5 * sin(row * 1.9 + c.x / W * 2.4 - uTime * TAU / 13.)) * .55 + .45;
	e *= uIntro * (1. - uFold);
	float soft = 0., hard = 0.;
	if (e > 0.) {
		soft = logo(q, 4.6);
		hard = logo(q, log2(max(1., 2048. / (W * uDpr))));
	}

	float wave = sin(c.x * .0052 + uTime * TAU / 13.) * 9.
		+ sin(c.x * .0021 - c.y * .006 + uTime * TAU / 26.) * 14.;
	vec2 toPointer = f - uPointer;
	float bump = exp(-dot(toPointer, toPointer) / 26000.) * 26. * uPush;
	float gap = mix(6.5, 10., step(700., view.x));
	float phase = mix(c.y, rad * 1.15, uFold) + wave * (1. - uFold * .75)
		- soft * e * gap * (1.7 + uBeat * 2.) + bump - uFold * uTime * 14.;
	float d = abs(fract(phase / gap) - .5) * gap;
	float thickness = mix(.55, gap * .335, hard * e) + uFold * 1.1 - uFade * (gap * .34 + 2.6);
	return mix(INK, PAPER, clamp(d - (gap * .5 - thickness) + .5, 0., 1.));
}

vec4 tunnel(vec3 behind, vec2 view, vec2 c) {
	vec2 p = c / min(view.x, view.y);
	p.y = -p.y;
	float r = length(p), a = atan(p.y, p.x);
	float hole = uHole * (1. + uBeat * .3);
	float depth = log(max(r, 1e-4) / hole) / .315;
	float t = depth - uTravel, ring = floor(t), g = fract(t);
	float dir = mod(ring, 2.) < 1. ? 1. : -1.;
	float spin = uTime * (.05 + .025 * mod(ring, 3.)) * dir + ring * .37;
	vec2 k = vec2((fract(a * 3. / TAU + spin) - .05) / .9, (g - .13) / .74);
	float lod = max(0., log2(1928. * 3. / (TAU * .9 * r * min(uSize.x, uSize.y))));
	float m = k.x > 0. && k.x < 1. && k.y > 0. && k.y < 1. ? logo(k, lod) : 0.;

	float near = smoothstep(0., 3.4, depth);
	vec3 tint = mix(vec3(.55, .53, .51), vec3(.96, .945, .925),
		clamp(near * .8 + uEnergy * .3 + uBeat * .35, 0., 1.));
	vec3 col = INK + (tint - INK) * m * near * (.86 + uBeat * .35)
		+ vec3(.9, .88, .85) * (.05 + .3 * uBeat) * exp(-abs(r - hole) * 11.);
	float inside = smoothstep(hole * .985, hole * 1.015, r);
	col *= mix(inside, 1., .1);
	float alpha = mix(1., inside, uOpen);
	return vec4(mix(behind, col, uTunnel) * alpha, alpha);
}

void main() {
	vec2 f = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y) / uDpr;
	vec2 view = uSize / uDpr;
	vec2 c = f - .5 * view;

	// Com o túnel inteiro na tela, as linhas não aparecem: não calcula.
	vec3 back = uTunnel < 1. ? lines(f, view, c, length(c)) : INK;
	color = uTunnel > 0. ? tunnel(back, view, c) : vec4(back, 1.);
}`;
