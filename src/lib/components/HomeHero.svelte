<script lang="ts">
	let { directusCollection }: { directusCollection?: string } = $props();
</script>

<section
	class="relative isolate min-h-[calc(100dvh-72px)] overflow-hidden px-4 pb-20 md:px-8"
	data-directus={directusCollection ? `collection:${directusCollection}` : undefined}
>
	<div
		class="hero-orb pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[min(140vw,900px)] -translate-x-1/2 rounded-full bg-gradient-to-b from-glow-cyan/25 via-glow-magenta/12 to-transparent blur-3xl"
		aria-hidden="true"
	></div>
	<div
		class="hero-float-a border-glow-lime/15 pointer-events-none absolute top-40 -right-24 h-72 w-72 rounded-full border bg-glow-lime/5 blur-2xl"
		aria-hidden="true"
	></div>
	<div
		class="hero-float-b border-glow-magenta/20 pointer-events-none absolute bottom-20 -left-16 h-64 w-64 rounded-full border bg-glow-magenta/5 blur-2xl"
		aria-hidden="true"
	></div>

	<div class="grain pointer-events-none absolute inset-0 opacity-[0.35] mix-blend-overlay"></div>

	<div class="relative mx-auto grid max-w-[1600px] gap-12 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8 lg:pt-4">
		<div class="space-y-8">
			<p
				class="text-glow-cyan/90 inline-flex max-w-prose items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-bold tracking-[0.2em] uppercase"
			>
				Love Foundation e.V.
				<span class="bg-glow-magenta inline-block h-1.5 w-1.5 rounded-full"></span>
				Global creative NGO
			</p>

			<h1
				class="font-serif text-5xl leading-[0.95] font-normal tracking-tight text-balance text-mist md:text-7xl lg:text-[5.25rem]"
			>
				Culture <em class="text-glow-amber not-italic">funding</em><br />
				clean water.
			</h1>

			<p class="text-mist/70 max-w-xl text-xl leading-relaxed md:text-2xl">
				Love Foundation is a community of activists and artists spreading love, connecting people and
				raising money for water development projects through cultural events — in the foundation’s own
				words on love-foundation.org.
			</p>

			<div class="flex flex-wrap gap-4">
				<a
					href="/support"
					class="rounded-full bg-gradient-to-r from-glow-cyan to-glow-lime px-8 py-4 text-base font-bold text-void shadow-[0_0_40px_-8px_rgba(47,230,255,0.55)] transition hover:-translate-y-0.5 hover:shadow-[0_0_48px_-6px_rgba(47,230,255,0.45)]"
					data-sveltekit-preload-data="hover"
				>
					Support the mission
				</a>
				<a
					href="/projects"
					class="border-mist/30 hover:border-glow-cyan/50 rounded-full border-2 bg-transparent px-8 py-4 text-base font-semibold transition hover:-translate-y-0.5"
					data-sveltekit-preload-data="hover"
				>
					See impact
				</a>
			</div>
		</div>

		<div class="relative mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none">
			<div class="relative aspect-square max-h-[min(72vw,520px)] [perspective:1200px] lg:max-h-[560px]">
				<div
					class="hero-card-a border-mist/20 absolute inset-[8%] rotate-[-4deg] rounded-[var(--radius-blob)] border bg-gradient-to-br from-glow-magenta/30 via-ink to-void shadow-[16px_16px_0_rgba(255,255,255,0.06)]"
				>
					<div class="flex h-full flex-col justify-between p-6 md:p-8">
						<span class="text-glow-lime text-xs font-bold tracking-widest uppercase">Hub signal</span>
						<p class="font-serif text-4xl md:text-5xl">love is action</p>
					</div>
				</div>
				<div
					class="hero-card-b border-mist/25 absolute inset-[4%] left-[18%] top-[22%] rotate-[6deg] rounded-[var(--radius-blob)] border bg-gradient-to-br from-glow-cyan/25 to-ink/90 shadow-[20px_20px_0_rgba(47,230,255,0.12)]"
				>
					<div class="flex h-full flex-col items-start justify-end gap-2 p-6 md:p-8">
						<span class="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">WASH</span>
						<p class="max-w-[12rem] text-sm leading-snug text-mist/70">
							Modular content blocks in Directus map straight to this surface.
						</p>
					</div>
				</div>
				<div
					class="hero-card-c border-glow-amber/40 absolute right-0 bottom-[6%] left-[28%] rotate-[3deg] rounded-[var(--radius-blob)] border bg-gradient-to-tr from-glow-amber/35 via-glow-magenta/20 to-transparent"
				>
					<div class="flex flex-wrap gap-2 p-5 md:p-6">
						{#each ['water', 'joy', 'purpose'] as tag}
							<span class="rounded-full border border-white/20 bg-void/40 px-4 py-2 text-sm font-bold tracking-wide uppercase"
								>{tag}</span
							>
						{/each}
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	@keyframes pulse-soft {
		0%,
		100% {
			opacity: 0.85;
			transform: translateX(-50%) scale(1);
		}
		50% {
			opacity: 1;
			transform: translateX(-50%) scale(1.03);
		}
	}
	@keyframes float {
		0%,
		100% {
			transform: translate(0, 0);
		}
		50% {
			transform: translate(-12px, 18px);
		}
	}
	@keyframes float-delayed {
		0%,
		100% {
			transform: translate(0, 0);
		}
		50% {
			transform: translate(16px, -14px);
		}
	}
	@keyframes card-drift {
		0%,
		100% {
			transform: rotate(-4deg) translateY(0);
		}
		50% {
			transform: rotate(-3deg) translateY(-8px);
		}
	}
	@keyframes card-drift-reverse {
		0%,
		100% {
			transform: rotate(6deg) translateY(0);
		}
		50% {
			transform: rotate(7deg) translateY(6px);
		}
	}

	.hero-orb {
		animation: pulse-soft 10s ease-in-out infinite;
	}
	.hero-float-a {
		animation: float 14s ease-in-out infinite;
	}
	.hero-float-b {
		animation: float-delayed 16s ease-in-out infinite;
	}
	.hero-card-a,
	.hero-card-c {
		animation: card-drift 9s ease-in-out infinite;
	}
	.hero-card-b {
		animation: card-drift-reverse 11s ease-in-out infinite;
	}

	@media (prefers-reduced-motion: reduce) {
		.hero-orb,
		.hero-float-a,
		.hero-float-b,
		.hero-card-a,
		.hero-card-b,
		.hero-card-c {
			animation: none !important;
		}
	}
</style>
