import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		description: z.string().default(''),
		tags: z.array(z.string()).default([]),
		series: z.string().optional(),
		// Where the post first appeared, e.g. "mathews2000.com (2001–2011)" or "Facebook".
		source: z.string().optional(),
		draft: z.boolean().default(false),
	}),
});

const pages = defineCollection({
	loader: glob({ base: './src/content/pages', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		description: z.string().default(''),
		updatedDate: z.coerce.date().optional(),
	}),
});

export const collections = { blog, pages };
