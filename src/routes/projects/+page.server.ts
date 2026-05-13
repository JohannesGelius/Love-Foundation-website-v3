import { fixtureProjects } from '$lib/content/fixtures';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	return { projects: fixtureProjects };
};
