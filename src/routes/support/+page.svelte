<script lang="ts">
	import { supportWays } from '$lib/content/fixtures';
</script>

<svelte:head>
	<title>Support — Love Foundation</title>
	<meta name="description" content="Donate, partner on benefits, offer in-kind support or join a monthly giving circle." />
</svelte:head>

<div class="mx-auto max-w-[1600px] px-4 py-14 md:px-8 md:py-20">
	<p class="text-glow-lime text-xs font-bold tracking-[0.25em] uppercase">Support</p>
	<h1 class="font-serif mt-3 text-5xl md:text-6xl">Keep the water moving.</h1>
	<p class="text-mist/70 mt-8 max-w-3xl text-xl leading-relaxed">
		There is no single “correct” way to help. Some people bring euros, others bring print capacity, legal
		hours or a venue on a quiet Tuesday. Below are common paths — replace contact details with your live
		form or CRM embed when you wire Support to Directus.
	</p>

	<div class="mt-16 grid gap-6 md:grid-cols-2">
		{#each supportWays as way}
			<article
				id={way.id}
				class="border-mist/15 scroll-mt-28 rounded-2xl border bg-gradient-to-br from-white/[0.06] to-transparent p-6 md:p-8"
			>
				<h2 class="font-serif text-2xl">{way.title}</h2>
				<p class="text-mist/65 mt-3 leading-relaxed">{way.text}</p>
				<a
					href={way.href}
					class="text-glow-cyan mt-6 inline-block text-sm font-bold hover:underline"
					data-sveltekit-preload-data="hover"
				>
					{way.cta} →
				</a>
			</article>
		{/each}
	</div>

	<section class="border-mist/15 mt-20 rounded-[var(--radius-blob)] border bg-ink/60 p-8 md:p-12" id="contact">
		<h2 class="font-serif text-2xl">Contact (placeholder)</h2>
		<p class="text-mist/65 mt-4 max-w-2xl text-sm leading-relaxed">
			Add your public email, contact form shortcode or ticketing policy here. For sensitive whistleblowing,
			provide a separate channel managed by trusted third parties — never only a marketing inbox.
		</p>
		<p class="text-mist/45 mt-4 font-mono text-sm">support@example.org · replace in production</p>
	</section>
</div>
