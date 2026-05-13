<script lang="ts">
	import { fixtureHubs, homeStats, pillars } from '$lib/content/fixtures';
	import HomeHero from '$lib/components/HomeHero.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const events = $derived(data.events ?? []);
	const upcoming = $derived(
		events.filter((e) => new Date(e.starttime) >= new Date()).slice(0, 6)
	);
	const featured = $derived(upcoming.length ? upcoming : events.slice(0, 6));
</script>

<svelte:head>
	<title>{data.site.siteName} — Culture funding clean water</title>
	<meta
		name="description"
		content="Love Foundation connects artists and activists to fund clean water and WASH projects through culture, events, Lovecasts and community action worldwide."
	/>
</svelte:head>

<HomeHero directusCollection="pages" />

<section class="mx-auto max-w-[1600px] px-4 md:px-8" aria-label="In numbers">
	<div
		class="border-mist/15 grid gap-px overflow-hidden rounded-3xl border bg-gradient-to-br from-white/10 to-transparent sm:grid-cols-2 lg:grid-cols-4"
	>
		{#each homeStats as stat}
			<div class="grain bg-void/80 px-6 py-10 backdrop-blur-sm md:px-8 md:py-12">
				<p class="font-serif text-5xl text-mist md:text-6xl">{stat.value}</p>
				<p class="text-mist/60 mt-2 max-w-[14rem] text-sm leading-snug font-semibold tracking-wide uppercase">
					{stat.label}
				</p>
			</div>
		{/each}
	</div>
</section>

<section class="mx-auto mt-24 max-w-[1600px] px-4 md:px-8">
	<div
		class="border-mist/12 overflow-hidden rounded-[var(--radius-blob)] border bg-gradient-to-br from-glow-magenta/10 via-ink/90 to-void p-8 md:p-14"
	>
		<div class="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
			<div>
				<p class="text-glow-cyan text-xs font-bold tracking-[0.25em] uppercase">Mission</p>
				<h2 class="font-serif mt-4 text-4xl text-balance text-mist md:text-5xl">
					A cultural playground with a serious purpose.
				</h2>
			</div>
			<div class="prose prose-invert prose-lg max-w-none text-mist/75">
				<p>
					Love Foundation channels nightlife, art and education into concrete support for water,
					sanitation and hygiene (WASH). Hubs self-organise around shared values: transparent budgets,
					safer spaces and honest storytelling about where funds flow.
				</p>
				<p>
					Many projects sit alongside partners such as <strong>Viva con Agua</strong> and local
					grassroots initiatives — always with clarity for donors and dignity for communities in the
					narrative.
				</p>
			</div>
		</div>
	</div>
</section>

<section class="mx-auto mt-24 max-w-[1600px] px-4 md:px-8" aria-labelledby="pillars-heading">
	<div class="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
		<div>
			<p class="text-glow-amber text-xs font-bold tracking-[0.25em] uppercase">Movement</p>
			<h2 id="pillars-heading" class="font-serif mt-3 text-4xl text-balance md:text-5xl">
				Five pillars, one heartbeat.
			</h2>
		</div>
		<a
			href="/projects"
			class="border-mist/25 hover:border-glow-lime/40 w-max rounded-full border px-5 py-2 text-sm font-semibold transition"
			data-sveltekit-preload-data="hover"
		>
			Explore projects →
		</a>
	</div>

	<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
		{#each pillars as pillar, i}
			<a
				href="/projects?pillar={pillar.slug}"
				class="pillar-card group border-mist/15 relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl border bg-ink/60 p-5 transition duration-300 hover:-translate-y-1 hover:border-white/25 md:min-h-[260px]"
				style="--pillar-accent: {pillar.color}"
				data-sveltekit-preload-data="hover"
			>
				<span
					class="text-mist/40 font-mono text-xs font-bold tracking-widest tabular-nums"
					aria-hidden="true"
				>
					{String(i + 1).padStart(2, '0')}
				</span>
				<div>
					<h3 class="text-xl font-bold tracking-tight">{pillar.title}</h3>
					<p class="text-mist/60 mt-2 text-sm leading-relaxed">{pillar.text}</p>
				</div>
				<span
					class="pointer-events-none absolute -right-8 -bottom-12 h-40 w-40 rounded-full opacity-40 blur-2xl transition group-hover:opacity-70"
					style="background: var(--pillar-accent)"
				></span>
			</a>
		{/each}
	</div>
</section>

{#if featured.length > 0}
	<section class="mx-auto mt-28 max-w-[1600px] px-4 md:px-8" aria-labelledby="events-heading">
		<div class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
			<div>
				<p class="text-glow-magenta text-xs font-bold tracking-[0.25em] uppercase">Calendar</p>
				<h2 id="events-heading" class="font-serif mt-2 text-4xl md:text-5xl">Culture with a pulse.</h2>
			</div>
			<a
				href="/events"
				class="rounded-full border border-white/20 px-5 py-2 text-sm font-semibold hover:bg-white/5"
				data-sveltekit-preload-data="hover"
			>
				All events
			</a>
		</div>
		<div
			class="border-mist/12 no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:gap-6"
		>
			{#each featured as event}
				<a
					href="/events#{event.slug}"
					class="border-mist/15 group bg-void/70 relative w-[min(88vw,340px)] shrink-0 snap-start overflow-hidden rounded-2xl border transition hover:border-glow-cyan/40 md:w-[300px]"
					data-sveltekit-preload-data="hover"
				>
					<div
						class="from-glow-cyan/30 to-glow-magenta/20 flex aspect-[4/5] flex-col justify-end bg-gradient-to-br p-5"
					>
						{#if event.imageUrl}
							<img
								src={event.imageUrl}
								alt=""
								class="absolute inset-0 h-full w-full object-cover opacity-60 mix-blend-luminosity transition group-hover:opacity-80"
							/>
						{/if}
						<div class="relative">
							<p class="text-mist/60 text-xs font-bold tracking-widest uppercase">
								{event.hub || 'Love event'}
							</p>
							<h3 class="mt-1 text-lg font-bold leading-snug">{event.title}</h3>
							{#if event.format}
								<p class="text-mist/45 mt-2 text-xs">{event.format}</p>
							{/if}
						</div>
					</div>
				</a>
			{/each}
		</div>
	</section>
{/if}

<section class="mx-auto mt-28 max-w-[1600px] px-4 md:px-8" aria-labelledby="projects-heading">
	<div class="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
		<div>
			<p class="text-glow-lime text-xs font-bold tracking-[0.25em] uppercase">Impact</p>
			<h2 id="projects-heading" class="font-serif mt-2 text-4xl md:text-5xl">Projects on the ground.</h2>
			<p class="text-mist/55 mt-3 max-w-xl text-sm md:text-base">
				Each line connects culture to water work — from club nights to classrooms. Full write-ups live on
				the projects page.
			</p>
		</div>
		<a href="/projects" class="text-glow-cyan text-sm font-semibold hover:underline" data-sveltekit-preload-data="hover"
			>View all projects →</a
		>
	</div>
	<div class="grid gap-4 md:grid-cols-2">
		{#each data.homeProjects as p}
			<a
				href="/projects#{p.slug}"
				class="border-mist/15 hover:border-glow-lime/35 group flex flex-col rounded-2xl border bg-white/[0.03] p-6 transition md:flex-row md:justify-between"
				data-sveltekit-preload-data="hover"
			>
				<div class="max-w-lg">
					<p class="text-mist/45 text-xs font-bold tracking-widest uppercase">
						{p.pillar} · {p.year}
					</p>
					<h3 class="mt-2 text-xl font-bold">{p.title}</h3>
					<p class="text-mist/60 mt-2 text-sm leading-relaxed">{p.excerpt}</p>
				</div>
				<ul class="text-mist/45 mt-4 flex flex-wrap gap-2 md:mt-0 md:max-w-[200px] md:flex-col md:items-end">
					{#each p.impact.slice(0, 2) as tag}
						<li class="rounded-full border border-white/10 px-2 py-0.5 text-xs">{tag}</li>
					{/each}
				</ul>
			</a>
		{/each}
	</div>
</section>

<section class="mx-auto mt-28 max-w-[1600px] px-4 md:px-8" aria-labelledby="lovecasts-heading">
	<div class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
		<div>
			<p class="text-glow-magenta text-xs font-bold tracking-[0.25em] uppercase">Audio</p>
			<h2 id="lovecasts-heading" class="font-serif mt-2 text-4xl md:text-5xl">Lovecasts.</h2>
			<p class="text-mist/55 mt-2 max-w-xl text-sm">Stories, mixes and long-form care for your ears between parties.</p>
		</div>
		<a href="/lovecasts" class="rounded-full border border-white/20 px-5 py-2 text-sm font-semibold hover:bg-white/5" data-sveltekit-preload-data="hover">Archive</a>
	</div>
	<div class="grid gap-4 md:grid-cols-3">
		{#each data.homeLovecasts as ep}
			<article class="border-mist/15 flex flex-col rounded-2xl border bg-ink/50 p-5">
				<p class="text-mist/40 text-xs font-mono">{ep.published} · {ep.duration}</p>
				<h3 class="mt-2 text-lg font-bold leading-snug">{ep.title}</h3>
				<p class="text-mist/60 mt-2 flex-1 text-sm leading-relaxed">{ep.blurb}</p>
				{#if ep.guests}
					<p class="text-mist/45 mt-3 text-xs">Guests: {ep.guests}</p>
				{/if}
			</article>
		{/each}
	</div>
</section>

<section class="mx-auto mt-28 max-w-[1600px] px-4 md:px-8" aria-labelledby="artists-heading">
	<div class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
		<div>
			<p class="text-glow-amber text-xs font-bold tracking-[0.25em] uppercase">Voices</p>
			<h2 id="artists-heading" class="font-serif mt-2 text-4xl md:text-5xl">Artists &amp; crews.</h2>
		</div>
		<a href="/artists" class="text-glow-cyan text-sm font-semibold hover:underline" data-sveltekit-preload-data="hover">Meet everyone →</a>
	</div>
	<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
		{#each data.homeArtists as a}
			<article class="border-mist/15 flex h-full flex-col rounded-2xl border bg-gradient-to-b from-white/[0.06] to-transparent p-5">
				<p class="text-mist/45 text-xs font-bold tracking-widest uppercase">{a.city} · {a.genres}</p>
				<h3 class="mt-2 text-lg font-bold">{a.name}</h3>
				<p class="text-mist/50 text-sm">{a.role}</p>
				<blockquote class="text-mist/75 mt-4 border-l-2 border-glow-cyan/50 pl-4 text-sm leading-relaxed italic">
					“{a.quote}”
				</blockquote>
			</article>
		{/each}
	</div>
</section>

<section class="mx-auto mt-28 max-w-[1600px] px-4 md:px-8" aria-label="Quotes from the network">
	<div class="grid gap-4 lg:grid-cols-3">
		{#each data.homeVoices as v}
			<figure class="border-mist/12 rounded-2xl border bg-white/[0.02] p-6">
				<blockquote class="font-serif text-xl leading-snug text-mist/90">“{v.quote}”</blockquote>
				<figcaption class="text-mist/45 mt-4 text-sm">
					<span class="text-mist/80 font-semibold">{v.attribution}</span>
					· {v.context}
				</figcaption>
			</figure>
		{/each}
	</div>
</section>

<section class="mx-auto mt-28 max-w-[1600px] px-4 md:px-8">
	<div class="grid gap-10 lg:grid-cols-2">
		<div
			class="border-mist/15 relative overflow-hidden rounded-[var(--radius-blob)] border bg-gradient-to-tr from-glow-cyan/12 via-transparent to-glow-lime/10 p-8 md:p-10"
		>
			<div class="grain pointer-events-none absolute inset-0 opacity-25"></div>
			<div class="relative">
				<p class="text-glow-lime text-xs font-bold tracking-[0.25em] uppercase">Partners</p>
				<h2 class="font-serif mt-3 text-3xl text-balance md:text-4xl">Water is teamwork.</h2>
				<ul class="mt-8 space-y-5">
					{#each data.homePartners as partner}
						<li class="border-mist/10 border-b border-dashed pb-5 last:border-0 last:pb-0">
							{#if partner.href}
								<a href={partner.href} class="text-lg font-bold hover:text-glow-cyan" target="_blank" rel="noreferrer noopener"
									>{partner.name} ↗</a
								>
							{:else}
								<p class="text-lg font-bold">{partner.name}</p>
							{/if}
							<p class="text-mist/60 mt-1 text-sm leading-relaxed">{partner.blurb}</p>
						</li>
					{/each}
				</ul>
			</div>
		</div>
		<div
			class="border-mist/15 flex flex-col justify-center rounded-[var(--radius-blob)] border bg-ink/60 p-8 md:p-10"
		>
			<p class="text-glow-cyan text-xs font-bold tracking-[0.25em] uppercase">Publishing</p>
			<h2 class="font-serif mt-3 text-3xl text-balance md:text-4xl">Still powered by Directus.</h2>
			<p class="text-mist/65 mt-4 text-sm leading-relaxed">
				Editors manage blocks, assets and translations in the CMS; this front end stays fast with static
				prerendering. Live preview and the Visual Editor use the same <code class="text-glow-cyan/90">data-directus</code> hooks as
				before — now with room for longer stories on every surface.
			</p>
			<ul class="text-mist/55 mt-6 list-inside list-disc space-y-2 text-sm">
				<li>Roles, drafts and scheduled publishes</li>
				<li>Image presets for posters &amp; social crops</li>
				<li>Optional preview secret on requests</li>
			</ul>
		</div>
	</div>
</section>

<section class="mx-auto mt-28 max-w-[1600px] px-4 md:px-8" aria-labelledby="faq-heading">
	<h2 id="faq-heading" class="font-serif text-4xl md:text-5xl">Questions we hear often.</h2>
	<div class="mt-8 space-y-3">
		{#each data.homeFaq as item}
			<details class="border-mist/15 group rounded-2xl border bg-white/[0.03] px-5 open:bg-white/[0.05]">
				<summary
					class="cursor-pointer list-none py-4 font-semibold marker:content-none [&::-webkit-details-marker]:hidden"
				>
					<span class="flex items-center justify-between gap-4">
						{item.q}
						<span class="text-glow-cyan text-xl transition group-open:rotate-45">+</span>
					</span>
				</summary>
				<p class="text-mist/65 border-mist/10 border-t pb-4 text-sm leading-relaxed">{item.a}</p>
			</details>
		{/each}
	</div>
	<p class="text-mist/45 mt-6 text-sm">
		More answers on <a href="/about" class="text-glow-cyan font-semibold hover:underline">About</a> and
		<a href="/support" class="text-glow-cyan font-semibold hover:underline">Support</a>.
	</p>
</section>

<section class="mx-auto mt-28 max-w-[1600px] px-4 pb-12 md:px-8" aria-labelledby="hubs-heading">
	<div class="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
		<div>
			<p class="text-glow-cyan text-xs font-bold tracking-[0.25em] uppercase">Where is the love?</p>
			<h2 id="hubs-heading" class="font-serif mt-2 text-4xl md:text-5xl">Hubs on the map.</h2>
			<p class="text-mist/55 mt-2 max-w-xl text-sm">
				Hubs are volunteer-led cells — not franchises. Each shapes its programme while sharing reporting
				standards.
			</p>
		</div>
		<a
			href="/join"
			class="from-glow-magenta/90 to-glow-amber/80 w-max rounded-full bg-gradient-to-r px-6 py-2.5 text-sm font-bold text-void"
			data-sveltekit-preload-data="hover"
		>
			Open a hub
		</a>
	</div>
	<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
		{#each fixtureHubs as hub}
			<div
				class="border-mist/12 flex items-center justify-between gap-4 rounded-2xl border bg-white/[0.03] px-5 py-4 backdrop-blur-sm"
			>
				<div>
					<p class="text-lg font-bold">{hub.name}</p>
					<p class="text-mist/50 text-sm">{hub.city}</p>
				</div>
				<span
					class="h-10 w-10 shrink-0 rounded-full border border-white/15"
					style="background: radial-gradient(circle at 30% 30%, {hub.accent}, transparent 70%)"
					aria-hidden="true"
				></span>
			</div>
		{/each}
	</div>
</section>

<section class="mx-auto max-w-[1600px] px-4 py-24 md:px-8">
	<div
		class="border-glow-cyan/25 relative overflow-hidden rounded-[var(--radius-blob)] border bg-gradient-to-br from-white/10 to-transparent px-8 py-16 text-center md:px-16"
	>
		<h2 class="font-serif text-4xl text-balance md:text-5xl">Bring your frequency.</h2>
		<p class="text-mist/65 mx-auto mt-4 max-w-2xl text-lg">
			Volunteer, perform, design, document — every role keeps the water fund flowing and the dance floor
			honest.
		</p>
		<div class="mt-8 flex flex-wrap justify-center gap-4">
			<a
				href="/join"
				class="rounded-full bg-mist px-8 py-3.5 text-base font-bold text-void transition hover:bg-white"
				data-sveltekit-preload-data="hover"
			>
				Join the family
			</a>
			<a
				href="/support"
				class="border-mist/40 rounded-full border-2 px-8 py-3.5 text-base font-semibold hover:bg-white/5"
				data-sveltekit-preload-data="hover"
			>
				Donate
			</a>
		</div>
	</div>
</section>

<style>
	.no-scrollbar {
		scrollbar-width: none;
	}
	.no-scrollbar::-webkit-scrollbar {
		display: none;
	}
</style>
