<script lang="ts">
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const pillar = $derived(browser ? page.url.searchParams.get('pillar') : null);
	const filtered = $derived(
		pillar ? data.projects.filter((p) => p.pillar === pillar) : data.projects
	);
</script>

<svelte:head>
	<title>Projects — Love Foundation</title>
	<meta
		name="description"
		content="Fundraising formats, education programmes and community projects from the Love Foundation network."
	/>
</svelte:head>

<div class="mx-auto max-w-[1600px] px-4 py-14 md:px-8 md:py-20">
	<p class="text-glow-lime text-xs font-bold tracking-[0.25em] uppercase">Impact</p>
	<h1 class="font-serif mt-3 text-5xl text-balance md:text-6xl">Projects</h1>
	<p class="text-mist/65 mt-6 max-w-3xl text-lg leading-relaxed">
		Project titles and long-form reports mirror the public <a class="text-glow-cyan font-semibold hover:underline" href="https://love-foundation.org/projects">love-foundation.org/projects</a> pages (Nina Manzi WASH bus, Viva con Agua Sankt Pauli, Brazil tour 2018, Simavi Kenya, Bihar WASH). Figures inside reports are historical — always confirm current numbers with the foundation before publishing.
	</p>

	{#if pillar}
		<p class="text-mist/55 mt-6 text-sm">
			Filtered by pillar <strong class="text-glow-cyan">{pillar}</strong> —
			<a href="/projects" class="text-glow-amber font-semibold hover:underline">show all</a>
		</p>
	{/if}

	<div class="mt-14 grid gap-6 lg:grid-cols-2">
		{#each filtered as p}
			<article
				id={p.slug}
				class="border-mist/15 scroll-mt-28 rounded-[var(--radius-blob)] border bg-gradient-to-b from-white/[0.05] to-transparent p-6 md:p-8"
			>
				<p class="text-mist/45 text-xs font-bold tracking-widest uppercase">
					{p.pillar} · {p.year}{#if p.region} · {p.region}{/if}
				</p>
				<h2 class="font-serif mt-3 text-2xl md:text-3xl">{p.title}</h2>
				<p class="text-mist/70 mt-3 leading-relaxed">{p.excerpt}</p>
				<p class="text-mist/60 mt-4 text-sm leading-relaxed">{p.body}</p>
				<h3 class="text-mist/80 mt-6 text-xs font-bold tracking-widest uppercase">Signals</h3>
				<ul class="text-mist/55 mt-2 flex flex-wrap gap-2">
					{#each p.impact as tag}
						<li class="rounded-full border border-white/10 bg-void/40 px-3 py-1 text-xs">{tag}</li>
					{/each}
				</ul>
				{#if p.lfProjectUrl}
					<p class="mt-6">
						<a
							href={p.lfProjectUrl}
							class="text-glow-cyan text-sm font-bold hover:underline"
							target="_blank"
							rel="noreferrer noopener"
						>
							Read on love-foundation.org ↗
						</a>
					</p>
				{/if}
			</article>
		{/each}
	</div>
</div>
