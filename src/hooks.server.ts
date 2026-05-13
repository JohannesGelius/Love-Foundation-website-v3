import { env } from '$env/dynamic/private';
import type { Handle } from '@sveltejs/kit';

/** Enables draft content when Directus live preview posts the secret header. */
export const handle: Handle = async ({ event, resolve }) => {
	const previewSecret = event.request.headers.get('x-preview-secret');
	if (env.DIRECTUS_PREVIEW_SECRET && previewSecret === env.DIRECTUS_PREVIEW_SECRET) {
		event.locals.preview = true;
		event.locals.draft = true;
	}
	return resolve(event);
};
