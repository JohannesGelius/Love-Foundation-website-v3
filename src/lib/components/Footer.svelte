<script lang="ts">
	import type { SiteSettings } from '$lib/types/site';

	let { site }: { site: SiteSettings } = $props();
	const year = new Date().getFullYear();
</script>

<footer class="border-mist/10 relative mt-24 border-t bg-ink/80">
	<div class="grain absolute inset-0 opacity-40"></div>
	<div class="relative mx-auto max-w-[1600px] px-4 py-16 md:px-8">
		<div class="grid gap-12 md:grid-cols-[1.2fr_1fr]">
			<div class="max-w-xl space-y-4">
				<p class="font-serif text-3xl italic text-mist/95 md:text-4xl">Love is a practice.</p>
				<p class="text-mist/60 text-lg leading-relaxed">{site.footerBlurb}</p>
			</div>
			<div class="flex flex-col gap-6 md:items-end">
				<div class="flex flex-wrap gap-3">
					{#each site.social as s}
						<a
							href={s.href}
							class="border-mist/20 hover:border-glow-cyan/50 rounded-full border px-4 py-2 text-sm font-semibold transition"
							target="_blank"
							rel="noreferrer noopener"
						>
							{s.label}
						</a>
					{/each}
				</div>
				<nav class="text-mist/45 flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Legal">
					<a href="/impressum" class="hover:text-glow-cyan transition">Impressum</a>
					<a href="/privacy" class="hover:text-glow-cyan transition">Privacy</a>
				</nav>
			</div>
		</div>
		<p class="text-mist/35 mt-16 text-sm">© {year} {site.siteName} e.V. — Culture funding clean water.</p>
	</div>
</footer>
