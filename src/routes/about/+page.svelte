<script lang="ts">
	import { fixtureFaq, fixtureTimeline } from '$lib/content/fixtures';
</script>

<svelte:head>
	<title>About — Love Foundation</title>
	<meta name="description" content="History, values and how Love Foundation connects culture with clean water and WASH projects." />
</svelte:head>

<div class="mx-auto max-w-[1600px] px-4 py-14 md:px-8 md:py-20">
	<p class="text-mist/50 mb-6 max-w-3xl text-sm">
		Text below summarises and quotes the public manifesto at
		<a class="text-glow-cyan font-semibold hover:underline" href="https://love-foundation.org/about">love-foundation.org/about</a> — always defer to the live site for legal or policy wording.
	</p>
	<p class="text-glow-cyan text-xs font-bold tracking-[0.25em] uppercase">About</p>
	<h1 class="font-serif mt-4 max-w-4xl text-5xl text-balance md:text-6xl">Culture that refuses to look away from water.</h1>
	<p class="text-mist/70 mt-8 max-w-3xl text-xl leading-relaxed">
		Love Foundation e.V. is a non-profit association registered in Germany. The network grew from Berlin’s
		nightlife and art scenes into an international community of hubs — always volunteer-heavy, always
		learning how to fundraise with transparency and care.
	</p>

	<section class="mt-20 grid gap-12 lg:grid-cols-[1fr_1.1fr]" aria-labelledby="values-heading">
		<div>
			<h2 id="values-heading" class="font-serif text-3xl md:text-4xl">What we try to keep true</h2>
			<ul class="text-mist/75 mt-8 space-y-5 text-lg leading-relaxed">
				<li>
					<strong class="text-mist">Transparency.</strong> Budget splits before doors, reconciliations
					afterwards, plain language for donors who are not accountants.
				</li>
				<li>
					<strong class="text-mist">Dignity in storytelling.</strong> Communities with lived experience of
					water stress lead how their stories are framed — we do not trade in poverty tourism.
				</li>
				<li>
					<strong class="text-mist">Nightlife as infrastructure.</strong> Clubs and radios are cultural
					infrastructure; crews deserve fair fees, breaks and safeguarding support.
				</li>
				<li>
					<strong class="text-mist">Solidarity over charity.</strong> We organise with partners, not “for”
					them from a distance.
				</li>
			</ul>
		</div>
		<div class="border-mist/15 rounded-[var(--radius-blob)] border bg-white/[0.03] p-8">
			<h3 class="font-serif text-2xl">How hubs relate to the Verein</h3>
			<p class="text-mist/65 mt-4 text-sm leading-relaxed">
				The registered association (e.V.) holds governance, banking and compliance for core operations in
				Germany. Hubs abroad usually operate as informal collectives or local entities that collaborate
				under memoranda of understanding — exact arrangements vary and should always be documented in your
				live governance wiki, not only on this marketing site.
			</p>
			<p class="text-mist/55 mt-4 text-sm leading-relaxed">
				If you are preparing due diligence for a grant, request the latest statutes, annual report and
				policy pack via Support — do not rely on this brochure copy alone.
			</p>
		</div>
	</section>

	<section class="mt-24" aria-labelledby="timeline-heading">
		<h2 id="timeline-heading" class="font-serif text-3xl md:text-4xl">A short timeline</h2>
		<ol class="relative mt-10 border-l border-white/10 pl-8 md:pl-12">
			{#each fixtureTimeline as row}
				<li class="mb-12 last:mb-0">
					<span
						class="border-glow-cyan/50 bg-void absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border md:-left-[11px]"
						aria-hidden="true"
					></span>
					<p class="text-glow-amber font-mono text-sm font-bold">{row.year}</p>
					<h3 class="mt-1 text-xl font-bold">{row.title}</h3>
					<p class="text-mist/65 mt-2 max-w-2xl leading-relaxed">{row.text}</p>
				</li>
			{/each}
		</ol>
	</section>

	<section class="mt-24" aria-labelledby="faq-about-heading">
		<h2 id="faq-about-heading" class="font-serif text-3xl md:text-4xl">Governance &amp; practical questions</h2>
		<div class="mt-8 space-y-3">
			{#each fixtureFaq as item}
				<details class="border-mist/15 rounded-2xl border bg-white/[0.03] px-5 open:bg-white/[0.05]">
					<summary class="cursor-pointer py-4 font-semibold">{item.q}</summary>
					<p class="text-mist/65 border-mist/10 border-t pb-4 text-sm leading-relaxed">{item.a}</p>
				</details>
			{/each}
		</div>
	</section>
</div>
