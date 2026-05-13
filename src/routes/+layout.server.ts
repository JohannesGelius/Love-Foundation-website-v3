import { siteSettings } from '$lib/content/fixtures';
import { fetchUpcomingEvents } from '$lib/server/directus';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async () => {
	const events = await fetchUpcomingEvents(20);
	return { site: siteSettings, events };
};
