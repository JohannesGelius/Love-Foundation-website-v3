<script lang="ts">
	import { joinRoles } from '$lib/content/fixtures';
</script>

<svelte:head>
	<title>Join — Love Foundation</title>
	<meta name="description" content="Volunteer roles, hub hosting and ways to join the Love Foundation network." />
</svelte:head>

<div class="mx-auto max-w-[1600px] px-4 py-14 md:px-8 md:py-20">
	<p class="text-glow-magenta text-xs font-bold tracking-[0.25em] uppercase">Join</p>
	<h1 class="font-serif mt-3 text-5xl md:text-6xl">The room is already building itself.</h1>
	<p class="text-mist/70 mt-8 max-w-3xl text-xl leading-relaxed">
		Most roles are unpaid and time-bounded — we try to be honest about that up front. What you get back is
		a network that shares riders, translation lists, safeguarding checklists and the occasional sunrise
		set that makes the admin worth it.
	</p>

	<ol class="mt-16 grid gap-4 md:grid-cols-2">
		{#each joinRoles as role, i}
			<li class="border-mist/15 flex flex-col rounded-2xl border bg-white/[0.03] p-6">
				<span class="text-mist/30 font-mono text-xs">{String(i + 1).padStart(2, '0')}</span>
				<h2 class="font-serif mt-2 text-xl">{role.title}</h2>
				<p class="text-mist/65 mt-2 flex-1 text-sm leading-relaxed">{role.text}</p>
				<p class="text-glow-amber mt-4 text-xs font-bold tracking-widest uppercase">{role.time}</p>
			</li>
		{/each}
	</ol>

	<section class="border-mist/15 mt-20 rounded-[var(--radius-blob)] border bg-gradient-to-tr from-glow-cyan/10 to-transparent p-8 md:p-12">
		<h2 class="font-serif text-2xl">How to raise your hand</h2>
		<ol class="text-mist/75 mt-6 list-decimal space-y-4 pl-5 text-sm leading-relaxed md:text-base">
			<li>Skim the roles above and pick something that fits your real weekly capacity.</li>
			<li>
				Send a short note to your nearest hub contact (once listed in Directus) or the central inbox on
				the Support page.
			</li>
			<li>Expect a human reply — we batch admin, so give it a week during festival season.</li>
			<li>
				If you want to start a new hub, include who is in the room already, which venues trust you, and
				which local water or health partners you would involve on day one.
			</li>
		</ol>
	</section>
</div>
