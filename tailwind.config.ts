/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		"./src/app/**/*.{js,ts,jsx,tsx}",
		"./src/components/**/*.{js,ts,jsx,tsx}",
		"./src/content/**/*.ts",
	],
	theme: {
		extend: {
			fontFamily: {
				sans: ["var(--font-archivo)", "Arial", "sans-serif"],
			},
			colors: {
				paper: "var(--paper)",
				ink: "var(--ink)",
				mid: "var(--mid)",
				sand: "var(--sand)",
			},
		},
	},
	plugins: [],
};
