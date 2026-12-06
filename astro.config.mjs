// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
	site: 'https://mathews2000.com',
	integrations: [sitemap()],
	trailingSlash: 'ignore',
});
