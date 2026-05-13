export type NavItem = { href: string; label: string; segment?: string };

export type SiteSettings = {
	siteName: string;
	tagline: string;
	nav: NavItem[];
	footerBlurb: string;
	social: { label: string; href: string }[];
};

export type Hub = { name: string; city: string; slug: string; accent: string };

export type EventCard = {
	slug: string;
	title: string;
	hub?: string;
	starttime: string;
	imageUrl?: string;
	description?: string;
	venue?: string;
	format?: string;
	/** Canonical event page on the public Love Foundation site */
	lfEventUrl?: string;
};

export type Pillar = { slug: string; title: string; text: string; color: string };

export type ProjectCard = {
	slug: string;
	title: string;
	pillar: string;
	excerpt: string;
	body: string;
	impact: string[];
	year: string;
	region?: string;
	/** Project detail on love-foundation.org when available */
	lfProjectUrl?: string;
};

export type Lovecast = {
	slug: string;
	title: string;
	duration: string;
	guests?: string;
	blurb: string;
	published: string;
	soundcloudUrl?: string;
};

export type ArtistSpot = {
	slug: string;
	name: string;
	role: string;
	city: string;
	genres: string;
	quote: string;
	lfProfileUrl?: string;
	imageUrl?: string;
};

export type FAQItem = { q: string; a: string };

export type TimelineItem = { year: string; title: string; text: string };

export type Partner = { name: string; href?: string; blurb: string };

export type VoiceQuote = { quote: string; attribution: string; context: string };

export type ContentBlock =
	| { type: 'hero'; headline: string; sub: string; ctaPrimary: string; ctaPrimaryHref: string; ctaSecondary: string; ctaSecondaryHref: string }
	| { type: 'richtext'; html: string }
	| { type: 'stats'; items: { value: string; label: string }[] };
