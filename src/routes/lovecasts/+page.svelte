<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Lovecasts — Love Foundation</title>
	<meta name="description" content="Radio shows, mixes and interviews from the Love Foundation network." />
</svelte:head>

<div class="mx-auto max-w-[1600px] px-4 py-14 md:px-8 md:py-20">
	<p class="text-glow-magenta text-xs font-bold tracking-[0.25em] uppercase">Audio</p>
	<h1 class="font-serif mt-3 text-5xl md:text-6xl">Lovecasts</h1>
	<p class="text-mist/65 mt-6 max-w-3xl text-lg leading-relaxed">
		Titles follow the index at <a class="text-glow-cyan font-semibold hover:underline" href="https://love-foundation.org/lovecasts">love-foundation.org/lovecasts</a>. Where we have a dedicated track URL on
		<a class="text-glow-cyan font-semibold hover:underline" href="https://soundcloud.com/love-foundation">SoundCloud</a>, it is linked; Radiocasts point to the account home until you wire exact slugs from Directus.
	</p>

	<ol class="mt-14 space-y-4">
		{#each data.lovecasts as ep, i}
			<li
				id={ep.slug}
				class="border-mist/15 scroll-mt-28 flex flex-col gap-3 rounded-2xl border bg-ink/50 p-5 md:flex-row md:items-start md:gap-8 md:p-6"
			>
				<span class="text-mist/30 font-mono text-sm tabular-nums md:w-12">{String(i + 1).padStart(2, '0')}</span>
				<div class="min-w-0 flex-1">
					<h2 class="font-serif text-xl md:text-2xl">{ep.title}</h2>
					{#if ep.published || ep.duration}
						<p class="text-mist/45 mt-1 text-xs">{[ep.published, ep.duration].filter(Boolean).join(' · ')}</p>
					{/if}
					<p class="text-mist/70 mt-3 text-sm leading-relaxed md:text-base">{ep.blurb}</p>
					{#if ep.guests}
						<p class="text-mist/50 mt-2 text-sm">With {ep.guests}</p>
					{/if}
					{#if ep.soundcloudUrl}
						<p class="mt-4">
							<a
								href={ep.soundcloudUrl}
								class="text-glow-magenta text-sm font-bold hover:underline"
								target="_blank"
								rel="noreferrer noopener"
							>
								Listen on SoundCloud ↗
							</a>
						</p>
					{/if}
				</div>
			</li>
		{/each}
	</ol>
</div>
