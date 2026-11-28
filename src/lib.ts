import { getCollection, type CollectionEntry } from 'astro:content';
import { TIME_ZONE } from './consts';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. Drafts show only in `astro dev`. */
export async function getPosts(): Promise<Post[]> {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function tagSlug(tag: string): string {
	return tag.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function formatDate(date: Date, style: 'long' | 'short' = 'long'): string {
	return date.toLocaleDateString('en-US', {
		timeZone: TIME_ZONE,
		year: 'numeric',
		month: style === 'long' ? 'long' : 'short',
		day: 'numeric',
	});
}

export function yearOf(date: Date): number {
	return Number(date.toLocaleDateString('en-US', { timeZone: TIME_ZONE, year: 'numeric' }));
}

/** CSS color for a blog topic, used by chips and cards. */
const TOPIC_COLORS: Record<string, string> = {
	family: 'var(--c-rose)',
	faith: 'var(--c-gold)',
	fitness: 'var(--c-teal)',
	'travel & outdoors': 'var(--c-pine)',
	technology: 'var(--c-sky)',
	'politics & society': 'var(--c-slate)',
	'economics & finance': 'var(--c-clay)',
	'books & ideas': 'var(--c-plum)',
};
export function topicColor(tag?: string): string {
	return (tag && TOPIC_COLORS[tag.toLowerCase()]) || 'var(--accent)';
}

/** Rough reading time in minutes for a post body. */
export function readingTime(body = ''): number {
	const words = body.replace(/<[^>]+>|[#*_>`\[\]()!-]/g, ' ').split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 230));
}
