import {
	fixtureArtists,
	fixtureFaq,
	fixtureLovecasts,
	fixturePartners,
	fixtureProjects,
	fixtureVoices
} from '$lib/content/fixtures';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	return {
		homeProjects: fixtureProjects.slice(0, 4),
		homeLovecasts: fixtureLovecasts.slice(0, 3),
		homeArtists: fixtureArtists.slice(0, 4),
		homeVoices: fixtureVoices,
		homePartners: fixturePartners,
		homeFaq: fixtureFaq.slice(0, 5)
	};
};
