<script lang="ts">
	import { page } from '$app/state';
	import type { SiteSettings } from '$lib/types/site';

	let { site }: { site: SiteSettings } = $props();
	let open = $state(false);

	const path = $derived(page.url.pathname);
	const segment = $derived(path === '/' ? undefined : path.split('/').filter(Boolean)[0]);
</script>

<a
	href="#main"
	class="fixed top-4 left-4 z-[200] -translate-y-20 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-mist transition-transform focus-visible:translate-y-0 focus-visible:ring-2 focus-visible:ring-[var(--color-glow-cyan)]"
>
	Skip to content
</a>

<header
	class="fixed top-0 right-0 left-0 z-[100] border-b border-white/10 bg-void/55 backdrop-blur-xl transition-[background] duration-500"
>
	<div class="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-3 md:px-8">
		<a href="/" class="group flex items-center gap-3" data-sveltekit-preload-data="hover">
			<span
				class="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-glow-cyan/25 via-glow-magenta/15 to-glow-lime/20 font-bold tracking-tighter shadow-[0_0_40px_-8px_rgba(47,230,255,0.45)] transition group-hover:shadow-[0_0_48px_-4px_rgba(255,60,172,0.5)]"
				aria-hidden="true"
			>
				<span class="text-sm">LF</span>
			</span>
			<span class="hidden flex-col leading-tight sm:flex">
				<span class="font-semibold tracking-wide">{site.siteName}</span>
				<span class="text-mist/55 max-w-[220px] truncate text-xs font-medium">{site.tagline}</span>
			</span>
		</a>

		<nav class="text-mist/85 hidden items-center gap-1 md:flex" aria-label="Primary">
			{#each site.nav as item}
				<a
					data-sveltekit-preload-data="hover"
					href={item.href}
					class="rounded-full px-3 py-2 text-sm font-semibold transition hover:bg-white/5 hover:text-mist {segment ===
					item.segment || (item.segment === undefined && segment === undefined)
						? 'bg-white/10 text-mist'
						: ''}"
				>
					{item.label}
				</a>
			{/each}
		</nav>

		<div class="flex items-center gap-2">
			<a
				href="/support"
				class="from-glow-magenta/90 to-glow-amber/85 hidden rounded-full bg-gradient-to-r px-4 py-2 text-sm font-bold text-void shadow-[0_0_24px_-4px_rgba(255,60,172,0.55)] sm:inline-flex"
				data-sveltekit-preload-data="hover"
			>
				Support
			</a>
			<button
				type="button"
				class="border-mist/25 hover:border-mist/50 relative flex h-11 w-11 items-center justify-center rounded-2xl border md:hidden"
				aria-expanded={open}
				aria-controls="mobile-drawer"
				onclick={() => (open = !open)}
			>
				<span class="sr-only">Menu</span>
				<span
					class="bg-mist absolute h-0.5 w-5 transition-all {open ? 'translate-y-0 rotate-45' : '-translate-y-1.5'}"
				></span>
				<span class="bg-mist absolute h-0.5 w-5 transition-opacity {open ? 'opacity-0' : ''}"></span>
				<span
					class="bg-mist absolute h-0.5 w-5 transition-all {open ? 'translate-y-0 -rotate-45' : 'translate-y-1.5'}"
				></span>
			</button>
		</div>
	</div>

	{#if open}
		<div
			class="border-mist/10 grain fixed inset-0 top-[60px] z-[90] flex flex-col gap-1 border-t bg-void/95 p-4 md:hidden"
			id="mobile-drawer"
		>
			{#each site.nav as item, i}
				<a
					href={item.href}
					class="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-lg font-semibold"
					style="animation: enter 0.35s ease {i * 40}ms both"
					onclick={() => (open = false)}
					data-sveltekit-preload-data="hover"
				>
					{item.label}
				</a>
			{/each}
			<a
				href="/support"
				class="from-glow-cyan/90 to-glow-lime/80 mt-2 rounded-2xl bg-gradient-to-r py-4 text-center text-lg font-bold text-void"
				onclick={() => (open = false)}
				data-sveltekit-preload-data="hover"
			>
				Support the mission
			</a>
		</div>
	{/if}
</header>

<style>
	@keyframes enter {
		from {
			opacity: 0;
			transform: translateY(12px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		[style*='animation'] {
			animation: none !important;
		}
	}
</style>
