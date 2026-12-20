import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.GITHUB_ACTIONS);

export default defineConfig({
	site: 'https://dima9891.github.io',
	base: isProd ? '/cairn-outpost' : '/',
	integrations: [
		starlight({
			title: 'Лесная застава',
			sidebar: [
				{
					label: 'Сеттинг',
					items: [{ autogenerate: { directory: 'lore' } }]
				},
				{
					label: 'Предыстории',
					items: [{ autogenerate: { directory: 'backgrounds' } }]
				},
				{
					label: 'Дополнительные правила',
					items: [{ autogenerate: { directory: 'rules' } }]
				},
			],
		}),
	],
});
