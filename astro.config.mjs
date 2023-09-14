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
						{label: 'New to studio', items:[
							{label: 'Signup and activate', link: '/studio/new-to-studio/signup-and-activate'},
							{label: 'How to login', link: '/studio/new-to-studio/how-to-login'},
							{label: 'Dashboard', link: '/studio/new-to-studio/dashboard'},
							{label: 'Setting up organisational details', link: '/studio/new-to-studio/organisation-details'},
							{label: 'Grant team access', link: '/studio/new-to-studio/team-access'},
							{label: 'Get tech support', link: '/studio/new-to-studio/tech-support'},
						]},
						{label: 'Everything about space', items:[
							{label: 'How to create a space', link: '/studio/everything-about-space/how-to-create'},
							{label: 'How to edit a space', link: '/studio/everything-about-space/how-to-edit'},
						]}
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
