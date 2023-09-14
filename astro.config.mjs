import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Cord Documentation',
			editLink: {
				baseUrl: 'https://github.com/dhiway/cord-documentation/tree/master/'
			},
			social: {
				github: 'https://cord.network',
			},
			sidebar: [
				{
					label: '#Mark Studio',
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: 'Studio overview', link: '/studio/overview/' },
					],
				},
				{
					label: 'Designer',
					items: [
						{label: 'Designer overview', link: '/designer/overfiew'}
					]
				},
			],
		lastUpdated: true
		}),
	],
});
