import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: '#Mark Studio Help',
			editLink: {
				baseUrl: 'https://github.com/dhiway/studio-documentation/tree/master/'
			},
			social: {
				github: 'https://studio.dhiway.com',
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
