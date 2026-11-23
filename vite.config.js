import { defineConfig } from 'vite';
import { svgSpritemap } from 'vite-plugin-svg-spritemap';
import { resolve } from 'node:path';

export default defineConfig({
	base: process.env.BASE_PATH || '/',
	input: {
		main: resolve(import.meta.dirname, 'index.html'),
		nested: resolve(import.meta.dirname, 'about.html'),
	},
	plugins: [
		svgSpritemap({
			pattern: 'src/resources/img/svg/*.svg',
			filename: 'assets/sprite.svg',
		}),
	],
});
