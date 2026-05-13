<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const list = $derived(data.events ?? []);

	function formatWhen(iso: string) {
		try {
			return new Intl.DateTimeFormat('en-GB', {
				weekday: 'short',
				day: 'numeric',
				month: 'short',
				year: 'numeric',
				hour: '2-digit',
				minute: '2-digit'
			}).format(new Date(iso));
		} catch {
			return iso;
		}
	}
</script>

<svelte:head>
	<title>Events — Love Foundation</title>
	<meta name="description" content="Benefits, workshops, open-airs and community sessions from Love Foundation hubs." />
</svelte:head>

<div class="mx-auto max-w-[1600px] px-4 py-14 md:px-8 md:py-20">
	<p class="text-glow-magenta text-xs font-bold tracking-[0.25em] uppercase">Calendar</p>
	<h1 class="font-serif mt-3 text-5xl md:text-6xl">Events</h1>
	<p class="text-mist/65 mt-6 max-w-3xl text-lg leading-relaxed">
		Snapshot of real events from <a class="text-glow-cyan font-semibold hover:underline" href="https://love-foundation.org/events">love-foundation.org/events</a> (titles, hubs, venues, dates and posters). With a Directus token this list can hydrate live; each row links to the canonical event page where available.
	</p>

	<ul class="mt-14 space-y-6">
		{#each list as e}
			<li
				id={e.slug}
				class="border-mist/15 scroll-mt-28 overflow-hidden rounded-2xl border bg-white/[0.03] md:grid md:grid-cols-[220px_1fr]"
			>
				<div
					class="relative flex min-h-[140px] flex-col justify-end bg-gradient-to-br from-glow-magenta/25 to-glow-cyan/15 p-5 md:min-h-[200px]"
				>
					{#if e.imageUrl}
						<img
							src={e.imageUrl}
							alt=""
							class="absolute inset-0 h-full w-full object-cover opacity-35"
						/>
					{/if}
					<p class="text-mist/50 relative z-[1] text-xs font-bold tracking-widest uppercase">
						{e.hub || 'Love Foundation'}
					</p>
					<p class="text-mist/90 relative z-[1] mt-1 font-mono text-sm">{formatWhen(e.starttime)}</p>
					{#if e.format}
						<p class="text-mist/60 relative z-[1] mt-2 text-xs">{e.format}</p>
					{/if}
				</div>
				<div class="relative p-5 md:p-8">
					<h2 class="font-serif text-2xl">{e.title}</h2>
					{#if e.venue}
						<p class="text-mist/50 mt-1 text-sm">{e.venue}</p>
					{/if}
					{#if e.description}
						<p class="text-mist/70 mt-4 leading-relaxed">{e.description}</p>
					{:else}
						<p class="text-mist/50 mt-4 text-sm italic">Open the official page for the full text and line-up.</p>
					{/if}
					{#if e.lfEventUrl}
						<p class="mt-5">
							<a
								href={e.lfEventUrl}
								class="text-glow-cyan text-sm font-bold hover:underline"
								target="_blank"
								rel="noreferrer noopener"
							>
								Event on love-foundation.org ↗
							</a>
						</p>
					{/if}
				</div>
			</li>
		{/each}
	</ul>
</div>
