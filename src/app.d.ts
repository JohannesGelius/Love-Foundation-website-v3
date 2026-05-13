// See https://svelte.dev/docs/kit/types#app.d.ts
import type { SiteSettings } from '$lib/types/site';

declare global {
	namespace App {
		interface Locals {
			preview?: boolean;
			draft?: boolean;
		}
		interface PageData {
			site?: SiteSettings;
		}
	}
}

export {};
