import { fixtureArtists } from '$lib/content/fixtures';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({ artists: fixtureArtists });
