// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import starlightLandingFooter, { DEFAULT_FOOTER_CONTENT } from 'starlight-landing-footer';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Docs with Tailwind',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/withastro/starlight' }],
			sidebar: [
				{
					label: 'Guides',
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: 'Example Guide', slug: 'guides/example' },
					],
				},
				{
					label: 'Reference',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
			],
			customCss: ['./src/styles/global.css'],
			plugins: [starlightLandingFooter()],
			// plugins: [starlightLandingFooter({
			// 	isLandingPageFn: (id) => id === '',
			// })],
			// plugins: [starlightLandingFooter({
			// 	content: [
			// 		'Up',
			// 		DEFAULT_FOOTER_CONTENT,
			// 		'Down'
			// 	],
			// })],
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
