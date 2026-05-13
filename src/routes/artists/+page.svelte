<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Artists — Love Foundation</title>
	<meta name="description" content="Residents, designers, educators and hosts who carry the Love Foundation mission." />
</svelte:head>

<div class="mx-auto max-w-[1600px] px-4 py-14 md:px-8 md:py-20">
	<p class="text-glow-amber text-xs font-bold tracking-[0.25em] uppercase">Network</p>
	<h1 class="font-serif mt-3 text-5xl md:text-6xl">Artists &amp; crews</h1>
	<p class="text-mist/65 mt-6 max-w-3xl text-lg leading-relaxed">
		This starter grid highlights artists whose pages we cross-checked on
		<a class="text-glow-cyan font-semibold hover:underline" href="https://love-foundation.org/artists">love-foundation.org/artists</a>. The full shuffle roster is much longer — connect Directus to mirror it automatically.
	</p>

	<div class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
		{#each data.artists as a}
			<article id={a.slug} class="border-mist/15 scroll-mt-28 flex flex-col rounded-2xl border bg-white/[0.03] p-6">
				{#if a.imageUrl}
					<img src={a.imageUrl} alt="" class="border-mist/20 mb-4 aspect-square w-full rounded-xl border object-cover" />
				{/if}
				<p class="text-mist/45 text-xs font-bold tracking-widest uppercase">{a.city}</p>
				<h2 class="font-serif mt-2 text-2xl">{a.name}</h2>
				<p class="text-glow-cyan/90 text-sm font-semibold">{a.role}</p>
				<p class="text-mist/40 mt-1 text-xs">{a.genres}</p>
				<blockquote class="text-mist/75 mt-4 flex-1 border-l-2 border-glow-amber/40 pl-4 text-sm leading-relaxed italic">
					“{a.quote}”
				</blockquote>
				{#if a.lfProfileUrl}
					<p class="mt-4">
						<a
							href={a.lfProfileUrl}
							class="text-glow-cyan text-sm font-bold hover:underline"
							target="_blank"
							rel="noreferrer noopener"
						>
							Profile on love-foundation.org ↗
						</a>
					</p>
				{/if}
			</article>
		{/each}
	</div>
</div>
