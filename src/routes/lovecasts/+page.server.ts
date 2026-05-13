import { fixtureLovecasts } from '$lib/content/fixtures';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({ lovecasts: fixtureLovecasts });
