/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				primary: '#2c3e50',
				secondary: '#34495e',
				accent: '#3498db',
				success: '#27ae60',
				danger: '#e74c3c',
				warning: '#f39c12',
				light: '#ecf0f1',
				dark: '#2c3e50',
			},
			fontFamily: {
				serif: ['Georgia', 'Times New Roman', 'serif'],
				mono: ['Courier New', 'monospace'],
			}
		},
	},
	plugins: [],
}
