import { createDirectus, readItems, rest, staticToken } from '@directus/sdk';
import { env } from '$env/dynamic/private';
import { env as pub } from '$env/dynamic/public';
import type { EventCard } from '$lib/types/site';
import { fixtureEvents, LF_SITE } from '$lib/content/fixtures';

type EventRow = {
	slug: string;
	title: string;
	starttime: string;
	hub?: string | { name?: string } | null;
	poster?: string | { id?: string } | null;
	description?: string | null;
	location?: string | null;
	category?: string | null;
};

const url = pub.PUBLIC_DIRECTUS_URL || '';
const token = env.DIRECTUS_STATIC_TOKEN || '';

export function isDirectusConfigured(): boolean {
	return Boolean(url && token && token !== 'fixture-mode');
}

function client() {
	return createDirectus(url.replace(/\/$/, ''))
		.with(rest())
		.with(staticToken(token));
}

export async function fetchUpcomingEvents(limit = 6): Promise<EventCard[]> {
	if (!isDirectusConfigured()) {
		return fixtureEvents.slice(0, limit);
	}
	try {
		const items = (await client().request(
			readItems('events', {
				fields: ['slug', 'title', 'starttime', 'hub', 'poster', 'description', 'location', 'category'],
				sort: ['starttime'],
				limit
			})
		)) as EventRow[];
		const base = url.replace(/\/$/, '');
		return items.map((e) => {
			const hub =
				typeof e.hub === 'object' && e.hub && 'name' in e.hub ? String(e.hub.name) : String(e.hub || '');
			let imageUrl: string | undefined;
			if (e.poster && typeof e.poster === 'object' && e.poster.id) {
				imageUrl = `${base}/assets/${e.poster.id}?key=card`;
			}
			return {
				slug: e.slug,
				title: e.title,
				starttime: e.starttime,
				hub,
				imageUrl,
				description: e.description ?? undefined,
				venue: e.location ?? undefined,
				format: e.category ?? undefined,
				lfEventUrl: `${LF_SITE}/events/${e.slug}`
			};
		});
	} catch {
		return fixtureEvents.slice(0, limit);
	}
}
