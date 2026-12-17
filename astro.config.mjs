// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://dima9891.github.io',
	base: '/cairn-outpost',
	integrations: [
		starlight({
			title: 'Лесная застава',
			sidebar: [
				{
					label: 'Предыстории',
					items: [{ autogenerate: { directory: 'backgrounds' } }]
				},
			],
		}),
	],
});
