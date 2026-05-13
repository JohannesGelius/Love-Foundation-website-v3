/**
 * Public programme data mirrored from Love Foundation’s live site and linked media.
 * Primary sources (verify before production): https://love-foundation.org/ ,
 * https://soundcloud.com/love-foundation , https://directus.love-foundation.org/ (public assets).
 */
import type {
	ArtistSpot,
	EventCard,
	FAQItem,
	Hub,
	Lovecast,
	Partner,
	Pillar,
	ProjectCard,
	SiteSettings,
	TimelineItem,
	VoiceQuote
} from '$lib/types/site';

export const LF_SITE = 'https://love-foundation.org';
const D = 'https://directus.love-foundation.org/assets';

export const siteSettings: SiteSettings = {
	siteName: 'Love Foundation',
	tagline: 'Culture funding clean water',
	nav: [
		{ href: '/', label: 'Home', segment: undefined },
		{ href: '/about', label: 'About', segment: 'about' },
		{ href: '/projects', label: 'Projects', segment: 'projects' },
		{ href: '/events', label: 'Events', segment: 'events' },
		{ href: '/artists', label: 'Artists', segment: 'artists' },
		{ href: '/lovecasts', label: 'Lovecasts', segment: 'lovecasts' },
		{ href: '/support', label: 'Support', segment: 'support' },
		{ href: '/join', label: 'Join', segment: 'join' }
	],
	footerBlurb:
		'Love Foundation is a community of activists and artists spreading love, connecting people and raising money for water development projects through cultural events — as described on love-foundation.org.',
	social: [
		{ label: 'Instagram', href: 'https://www.instagram.com/love_foundation/' },
		{ label: 'SoundCloud', href: 'https://soundcloud.com/love-foundation' },
		{ label: 'Website', href: LF_SITE }
	]
};

/** Figures and wording aligned with Love Foundation’s public “About” copy (water access statistic, founding story). */
export const homeStats = [
	{ value: '2013', label: 'Founded in the Netherlands — Maastricht students & a designer' },
	{ value: '1 in 10', label: 'People worldwide without safe drinking water (per LF “Water for all” pillar)' },
	{ value: '9', label: 'Active Love Hubs listed on love-foundation.org' },
	{ value: '12+', label: 'Countries where LF has organised events (home page list)' }
];

/** The five pillars as on https://love-foundation.org/about (titles shortened for UI). */
export const pillars: Pillar[] = [
	{
		slug: 'universal-love',
		title: 'Universal Love',
		text: 'Respect, dignity and trust — the foundation’s definition of love in action.',
		color: 'var(--color-glow-magenta)'
	},
	{
		slug: 'water-for-all',
		title: 'Water for all',
		text: 'Clean drinking water and sanitation as the logical goal when joy meets purpose.',
		color: 'var(--color-glow-cyan)'
	},
	{
		slug: 'community-spirit',
		title: 'Community Spirit',
		text: 'Teams, hubs and co-creation — “together we can be strong”.',
		color: 'var(--color-glow-lime)'
	},
	{
		slug: 'joyful-purpose',
		title: 'Joyful purpose',
		text: 'Parties, exhibitions and concerts that combine joy with a clear social purpose.',
		color: 'var(--color-glow-amber)'
	},
	{
		slug: 'shared-sustainability',
		title: 'Shared sustainability',
		text: 'Environmental, social and governance sustainability across projects.',
		color: '#b388ff'
	}
];

/** Event metadata from individual event pages on love-foundation.org (posters via public Directus `key=event-poster`). */
export const fixtureEvents: EventCard[] = [
	{
		slug: 'cosy-festival-2025',
		title: 'CoSy Festival 2025',
		hub: 'Magdeburg',
		starttime: '2025-07-10T20:00:00.000Z',
		format: 'festival',
		venue: 'Schloss Dornburg',
		description:
			'Four-day CoSy Festival at Schloss Dornburg — hub Magdeburg. Line-up and tickets are published on the official Love Foundation events page.',
		imageUrl: `${D}/2eae5164-1e99-47fb-8203-3f0e8b920635?key=event-poster`,
		lfEventUrl: `${LF_SITE}/events/cosy-festival-2025`
	},
	{
		slug: 'forever-thirsty-x-love-gruam',
		title: 'Forever Thirsty X Love Gruam',
		hub: 'Munich',
		starttime: '2025-12-05T15:00:00.000Z',
		format: 'party',
		venue: 'Forever Thirsty and Zur Gruam',
		description: 'Munich hub party — artists supporting the event include JoaRas (listed on the official event page).',
		lfEventUrl: `${LF_SITE}/events/forever-thirsty-x-love-gruam`
	},
	{
		slug: 'love-de-la-musique-2',
		title: 'Love de la Musique #2',
		hub: 'Magdeburg',
		starttime: '2025-06-21T12:00:00.000Z',
		format: 'party',
		venue: 'Klosterbergegarten',
		description:
			'Daytime programme in Klosterbergegarten with Jule, Coco Renard and HappyCityHippie among the supporting artists.',
		lfEventUrl: `${LF_SITE}/events/love-de-la-musique-2`
	},
	{
		slug: 'nebula-nautika',
		title: 'Nebula Nautika',
		hub: 'Hamburg',
		starttime: '2025-04-04T21:00:00.000Z',
		format: 'party',
		venue: 'Hafenklang',
		description:
			'Hafenklang party with DINKS, Bosse Faust, Melbo & Falke, Jakob Seidensticker b2b Melina, Voyager 3, FULICA ACKTRA and aynā.',
		lfEventUrl: `${LF_SITE}/events/nebula-nautika`
	},
	{
		slug: 'fest-der-universellen-liebe-3',
		title: 'Fest der universellen Liebe #3',
		hub: 'Magdeburg',
		starttime: '2025-02-14T16:00:00.000Z',
		format: 'other',
		venue: 'Kulturzentrum Feuerwache Magdeburg',
		description: 'Multi-day gathering with Nawaf Guzman, Jule and Coco Renard listed as supporting artists.',
		lfEventUrl: `${LF_SITE}/events/fest-der-universellen-liebe-3`
	},
	{
		slug: 'raketenstart-zum-jupiter-flinta-power',
		title: 'Raketenstart zum Jupiter - FLINTA* POWER',
		hub: 'Hamburg',
		starttime: '2024-11-22T18:00:00.000Z',
		format: 'party',
		venue: 'Jupiter',
		description: 'Hamburg hub FLINTA* POWER night at Jupiter.',
		imageUrl: `${D}/cdd386f1-eab1-4b82-b89e-2336978f0005?key=event-poster`,
		lfEventUrl: `${LF_SITE}/events/raketenstart-zum-jupiter-flinta-power`
	},
	{
		slug: 'cosy-festival-2024',
		title: 'CoSy Festival 2024',
		hub: 'Magdeburg',
		starttime: '2024-08-09T10:00:00.000Z',
		format: 'festival',
		venue: 'Schloss Dornburg',
		description: 'Previous edition of CoSy Festival at Schloss Dornburg, Magdeburg hub.',
		imageUrl: `${D}/d6392f97-244c-4ba9-8a5b-a5f84938d9cf?key=event-poster`,
		lfEventUrl: `${LF_SITE}/events/cosy-festival-2024`
	},
	{
		slug: 'ten-years-of-love',
		title: 'Ten Years Of Love (Foundation)',
		hub: 'Global',
		starttime: '2023-06-02T10:00:00.000Z',
		format: 'festival',
		venue: 'Katzensprung Gelände',
		description:
			'Anniversary gathering with Duygu, Aio, To Be Honest, GIZMO, Nadav Dagon, Kotoe, Casio, Tante Dante, Marcel Puntheller, Dorian Fecht, Sauerkraut, ME.N.U., Zodya, Octopus Garden, Mama Jo and others.',
		lfEventUrl: `${LF_SITE}/events/ten-years-of-love`
	},
	{
		slug: 'glacis-open-air-2023',
		title: 'Glacis Open Air 2023',
		hub: 'Magdeburg',
		starttime: '2023-07-22T12:00:00.000Z',
		format: 'festival',
		venue: 'Glacis Park Magdeburg',
		description:
			'Open air in Glacis Park with HansCendence, Diladi, zhart & true nature, monkyman, Dante and Matrusch*k.',
		lfEventUrl: `${LF_SITE}/events/glacis-open-air-2023`
	},
	{
		slug: 'love-exhibition',
		title: 'Love Exhibition',
		hub: 'Berlin',
		starttime: '2017-12-01T15:00:00.000Z',
		format: 'art exhibition',
		venue: 'ESCP Europe Berlin Campus',
		description: 'Art exhibition documented on the Love Foundation events archive.',
		imageUrl: `${D}/a75f34af-e9cd-4bf2-be9e-3d47f190d032?key=event-poster`,
		lfEventUrl: `${LF_SITE}/events/love-exhibition`
	}
];

export const fixtureHubs: Hub[] = [
	{ name: 'Maastricht', city: 'Netherlands', slug: 'maastricht', accent: 'var(--color-glow-cyan)' },
	{ name: 'Berlin', city: 'Germany', slug: 'berlin', accent: 'var(--color-glow-magenta)' },
	{ name: 'Global', city: 'Network', slug: 'global', accent: 'var(--color-glow-lime)' },
	{ name: 'Brussels', city: 'Belgium', slug: 'brussels', accent: '#7af0c4' },
	{ name: 'Munich', city: 'Germany', slug: 'munich', accent: 'var(--color-glow-amber)' },
	{ name: 'Capetown', city: 'South Africa', slug: 'capetown', accent: '#f472b6' },
	{ name: 'Magdeburg', city: 'Germany', slug: 'magdeburg', accent: '#c4b5fd' },
	{ name: 'Hamburg', city: 'Germany', slug: 'hamburg', accent: 'var(--color-glow-cyan)' },
	{ name: 'Oresund', city: 'Region', slug: 'oresund', accent: 'var(--color-glow-lime)' }
];

export const fixtureProjects: ProjectCard[] = [
	{
		slug: 'nina-manzi-cape-town-wash-bus-project',
		title: 'Nina Manzi — Cape Town WASH Bus Project',
		pillar: 'water-for-all',
		year: '2022–ongoing',
		region: 'South Africa',
		excerpt:
			'Mobile showers and toilets for people experiencing homelessness in Cape Town, implemented with Viva con Agua South Africa and partners such as U-Turn and Absolute Ablutions — as documented on love-foundation.org.',
		body: 'Named “Nina Manzi” (“mother of water”), the bus pilot launched in Claremont in July 2022 with four showers and four bathrooms designed by Absolute Ablutions and artwork by Baz-Art. U-Turn’s voucher system lets guests use earned vouchers rather than anonymous “hand-outs”. The Love Foundation project report describes how access to hygiene supports dignity and pathways back into society.',
		impact: ['Viva con Agua South Africa', 'U-Turn voucher programme', 'Baz-Art bus artwork'],
		lfProjectUrl: `${LF_SITE}/projects/nina-manzi-cape-town-wash-bus-project`
	},
	{
		slug: 'viva-con-agua-de-sankt-pauli-e-v',
		title: 'Viva con Agua de Sankt Pauli e.V.',
		pillar: 'water-for-all',
		year: 'Ongoing partnership',
		region: 'Germany / global',
		excerpt:
			'Hamburg-based charitable organisation — recipient of fundraising from Love Foundation activities, as stated on the Love Foundation projects page.',
		body: 'Viva con Agua de Sankt Pauli campaigns for clean drinking water worldwide and describes itself as an open network and “All-Profit-Organisation”. Love Foundation’s project page reproduces their mission text and explains that most funds flow via Welthungerhilfe for professional project delivery.',
		impact: ['Welthungerhilfe project delivery', 'Cultural & sporting fundraisers', 'Water workshops in schools'],
		lfProjectUrl: `${LF_SITE}/projects/viva-con-agua-de-sankt-pauli-e-v`
	},
	{
		slug: 'brazil-tour-2018',
		title: 'Brazil Tour 2018',
		pillar: 'joyful-purpose',
		year: '2018',
		region: 'Brazil',
		excerpt:
			'Love Foundation tour through Rio de Janeiro, São Paulo, Brasília and Florianópolis — Portuguese programme description on love-foundation.org.',
		body: 'The archived project page outlines the tour dates in January 2018 and explains that Love Foundation is an international network raising resources for water and sanitation, with 80% of net profits to partner NGOs and 20% reinvested into local hub infrastructure.',
		impact: ['Rio, São Paulo, Brasília, Florianópolis dates', 'VcA & Simavi named partners', '80/20 split stated on LF page'],
		lfProjectUrl: `${LF_SITE}/projects/brazil-tour-2018`
	},
	{
		slug: 'simavi-project-in-kenya',
		title: 'Simavi project in Kenya',
		pillar: 'water-for-all',
		year: 'Programme archive',
		region: 'Kenya (Busia County)',
		excerpt:
			'“WASH and Learn!” — Eastern Africa community & school WASH learning programme with CABDA, Maji Milele and other partners, summarised on love-foundation.org.',
		body: 'Simavi’s programme text on the Love Foundation site describes linked school and household WASH facilities, CLTS in villages, menstrual hygiene management training, and knowledge sharing via washinschools.info — with Witteveen+Bos providing technical training to local NGOs.',
		impact: ['27 schools WASH construction (Kenya figures on LF page)', 'Learning exchange across East Africa', 'IRC / washinschools.info'],
		lfProjectUrl: `${LF_SITE}/projects/simavi-project-in-kenya`
	},
	{
		slug: 'wash-project-bihar',
		title: 'WASH project Bihar',
		pillar: 'water-for-all',
		year: '2015 visit report',
		region: 'India',
		excerpt:
			'Field report by founders Philippe Birker & David Caspers with partner GPSVS and Welthungerhilfe — full narrative on love-foundation.org.',
		body: 'The November 2015 visit report documents WASH committees, open-defecation-free villages, Matka filters and rainwater-harvesting awareness. It notes concrete outcomes such as diarrhoea cases trending to zero in monitored villages and women-led lobbying for electricity for public toilets.',
		impact: ['GPSVS community committees', 'Welthungerhilfe partnership', 'Open defecation free villages (per report)'],
		lfProjectUrl: `${LF_SITE}/projects/wash-project-bihar`
	}
];

export const fixtureLovecasts: Lovecast[] = [
	{
		slug: 'lovecast-113-oli-neate',
		title: 'Lovecast 113 — Oli Neate',
		duration: '',
		blurb: 'Listed on love-foundation.org/lovecasts and streamed on the Love Foundation SoundCloud.',
		published: '',
		soundcloudUrl: 'https://soundcloud.com/love-foundation/lovecast-113-oli-neate'
	},
	{
		slug: 'lovecast-108-duygu',
		title: 'Lovecast 108 — Duygu (recorded at Harry Klein)',
		duration: '',
		blurb: 'Episode title as published on love-foundation.org; SoundCloud URL matches the public track page.',
		published: '',
		soundcloudUrl:
			'https://soundcloud.com/love-foundation/lovecast-108-duygu-recorded-at-harry-klein-for-love-foundation-munich'
	},
	{
		slug: 'lovecast-115-human-power',
		title: 'Lovecast 115 — Human Power (A journey of love in the Wild West)',
		duration: '',
		blurb: 'From the Love Foundation SoundCloud catalogue (see official account).',
		published: '',
		soundcloudUrl: 'https://soundcloud.com/love-foundation/lovecast-115-human-power'
	},
	{
		slug: 'lovecast-17-urubu-marinka',
		title: 'Lovecast 17 — Urubu Marinka (August 2015, Love Hub Amsterdam)',
		duration: '',
		blurb: 'Historic episode still hosted on SoundCloud under the love-foundation account.',
		published: '2015-08',
		soundcloudUrl: 'https://soundcloud.com/love-foundation/lovecast-17-urubu-marinka-august-2015-for-love-hub-amsterdam'
	},
	{
		slug: 'radiocast-40-sozialhelden',
		title: 'Radiocast 40 — Interview mit Sozialhelden',
		duration: '',
		guests: 'Sozialhelden',
		blurb: 'From the “Radiocasts” list on love-foundation.org/lovecasts — stream via the Love Foundation SoundCloud account.',
		published: '',
		soundcloudUrl: 'https://soundcloud.com/love-foundation'
	},
	{
		slug: 'radiocast-38-love-foundation-brussels',
		title: 'Radiocast 38 — Interview with Love Foundation Brussels (Lucas Sinca & Jo)',
		duration: '',
		blurb: 'Title taken from the official Lovecasts index page.',
		published: '',
		soundcloudUrl: 'https://soundcloud.com/love-foundation'
	},
	{
		slug: 'radiocast-32-cape-town',
		title: 'Radiocast 32 — Interview with Love Foundation Cape Town',
		duration: '',
		blurb: 'Hub interview series listed on love-foundation.org.',
		published: '',
		soundcloudUrl: 'https://soundcloud.com/love-foundation'
	},
	{
		slug: 'radiocast-26-viva-con-agua',
		title: 'Radiocast 26 — Interview mit Viva con Agua (Anna Schaefer)',
		duration: '',
		blurb: 'Partner interview from the Radiocasts section on the Love Foundation website.',
		published: '',
		soundcloudUrl: 'https://soundcloud.com/love-foundation'
	}
];

export const fixtureArtists: ArtistSpot[] = [
	{
		slug: 'sinamin',
		name: 'Sinamin',
		role: 'Artist / DJ',
		city: 'Dresden (events)',
		genres: 'music',
		quote: 'Supported Love Foundation Dresden events Flohmarkt and Ravin’ Ravin’ 2020 (per love-foundation.org/artists/sinamin).',
		lfProfileUrl: `${LF_SITE}/artists/sinamin`,
		imageUrl: `${D}/20efdef1-d116-412c-95b7-bc0f66f727ca?key=artist-square`
	},
	{
		slug: 'zodya',
		name: 'Zodya',
		role: 'Artist / DJ',
		city: 'Berlin / Rotterdam',
		genres: 'music',
		quote:
			'Listed on Ten Years Of Love (Foundation), Love is in the Air II, and The Art of Loving editions among others (love-foundation.org/artists/zodya).',
		lfProfileUrl: `${LF_SITE}/artists/zodya`
	},
	{
		slug: 'madmoiselle',
		name: 'MADmoiselle',
		role: 'Artist / DJ',
		city: 'Magdeburg (events)',
		genres: 'music',
		quote: 'Supported Kulturbrücke Festival 2022 in Magdeburg (official artist page).',
		lfProfileUrl: `${LF_SITE}/artists/madmoiselle`,
		imageUrl: `${D}/f587fc08-9329-4225-8d0e-ebf0a68a4b5b?key=artist-square`
	},
	{
		slug: 'octopus-garden',
		name: 'Octopus Garden',
		role: 'Artist / DJ',
		city: 'Maastricht',
		genres: 'music',
		quote: 'Played Ten Years Of Love (Foundation), Love is in the Air II, Lab in Love and more (official LF artist page).',
		lfProfileUrl: `${LF_SITE}/artists/octopus-garden`
	},
	{
		slug: 'jule',
		name: 'Jule',
		role: 'Workshop / Magdeburg hub',
		city: 'Magdeburg',
		genres: 'workshop',
		quote:
			'Workshop genre; credited on Love de la Musique #2, Fest der universellen Liebe #3, Glacis Open Airs and Kulturbrücke editions (love-foundation.org/artists/jule).',
		lfProfileUrl: `${LF_SITE}/artists/jule`
	},
	{
		slug: 'nawaf-guzman',
		name: 'Nawaf Guzman',
		role: 'Artist',
		city: 'Magdeburg',
		genres: 'music',
		quote: 'Supporting artist on Fest der universellen Liebe #3 (event page on love-foundation.org).',
		lfProfileUrl: `${LF_SITE}/artists/nawaf-guzman`
	}
];

export const fixtureVoices: VoiceQuote[] = [
	{
		quote:
			'“I just cried underneath the water” — response from a guest after using the Nina Manzi WASH bus, quoted in Love Foundation’s Cape Town project report.',
		attribution: 'Project documentation',
		context: 'love-foundation.org — Nina Manzi WASH Bus Project'
	},
	{
		quote:
			'“Water is life. Therefore, our purpose next to spreading love is to enable the very poorest to feel joy, create long-lasting communities and families, by helping them to get the most important resource in life: Water.”',
		attribution: 'Love Foundation manifesto',
		context: 'About — Water for all pillar (abridged quote)'
	},
	{
		quote:
			'“We do our best to organise all our projects as sustainable as we can. Together we can leave this planet in a better state than we found it.”',
		attribution: 'Love Foundation',
		context: 'About — Shared sustainability pillar'
	}
];

export const fixturePartners: Partner[] = [
	{
		name: 'Viva con Agua de Sankt Pauli e.V.',
		href: 'https://www.vivaconagua.de/en/st-pauli/',
		blurb: 'Stated on love-foundation.org as recipient of Love Foundation fundraising; global WASH campaigns and cultural events from Hamburg.'
	},
	{
		name: 'Simavi',
		href: 'https://www.simavi.org/',
		blurb: 'Named partner on Love Foundation’s Kenya WASH programme page (“WASH and Learn!” Eastern Africa).'
	},
	{
		name: 'Welthungerhilfe',
		href: 'https://www.welthungerhilfe.de/',
		blurb: 'Implementation partner referenced in the Bihar field report and Viva con Agua project texts linked from Love Foundation.'
	},
	{
		name: 'Viva con Agua South Africa',
		href: 'https://vivaconagua.org.za/',
		blurb: 'Named in the Nina Manzi WASH bus project report on love-foundation.org.'
	}
];

export const fixtureTimeline: TimelineItem[] = [
	{
		year: '2013',
		title: 'Love Foundation founded',
		text: 'Two Maastricht University students and a designer start the movement in the Netherlands — per love-foundation.org home and About pages.'
	},
	{
		year: '2015',
		title: 'Bihar WASH field visit',
		text: 'Founders travel to India with Welthungerhilfe and GPSVS; detailed report published on the Love Foundation projects site.'
	},
	{
		year: '2018',
		title: 'Brazil tour',
		text: 'January dates in Rio, Curitiba, São Paulo, Brasília and Florianópolis — documented on the archived Brazil Tour 2018 project page.'
	},
	{
		year: '2019',
		title: 'Cape Town hub',
		text: 'Hub emerges from Cape Town’s water crisis context; background summarised in the Nina Manzi project report.'
	},
	{
		year: '2020',
		title: 'Viva con Agua South Africa & Villa Viva',
		text: 'Partnership deepens with a South African VcA branch and Villa Viva creative hub — described in the Nina Manzi documentation.'
	},
	{
		year: '2022',
		title: 'Nina Manzi rolls out',
		text: 'First WASH bus serves Claremont from July 2022; later Muizenberg and Mitchell’s Plain — timeline from Love Foundation’s long-form project page.'
	}
];

export const fixtureFaq: FAQItem[] = [
	{
		q: 'What is Love Foundation?',
		a: 'A community of activists and artists spreading love, connecting people and raising money for water development projects through cultural events — wording from love-foundation.org.'
	},
	{
		q: 'Where are the Love hubs?',
		a: 'The home page currently lists Maastricht, Berlin, Global, Brussels, Munich, Capetown, Magdeburg, Hamburg and Oresund as active hubs.'
	},
	{
		q: 'Who receives donations from fundraisers?',
		a: 'The projects page states that Viva con Agua de Sankt Pauli e.V. is the recipient of fundraising carried out by Love Foundation, with professional delivery via partners such as Welthungerhilfe for many water projects.'
	},
	{
		q: 'Is Love Foundation political?',
		a: 'The manifesto explains that LF is not a party but may speak on politics when core values are at stake — see “Is Love Foundation political?” on love-foundation.org/about.'
	},
	{
		q: 'Where can I hear Lovecasts?',
		a: 'Episodes are listed at love-foundation.org/lovecasts and streamed on SoundCloud at soundcloud.com/love-foundation.'
	},
	{
		q: 'How does LF describe “love”?',
		a: 'The About manifesto defines love as inclusive community spirit, freedom of self-expression, care, tolerance and non-violence — read the full chapter on their site.'
	}
];

export const supportWays = [
	{
		id: 'donate',
		title: 'One-off donation',
		text: 'Follow the donation routes published on the official Love Foundation / Viva con Agua channels — this demo site does not process payments.',
		cta: 'Open official site',
		href: LF_SITE
	},
	{
		id: 'partner',
		title: 'Benefit partnership',
		text: 'Venues and crews can align with LF’s transparency and safeguarding expectations — contact paths should match your live CRM.',
		cta: 'Official site',
		href: `${LF_SITE}/support`
	},
	{
		id: 'inkind',
		title: 'In-kind',
		text: 'Print, transport and catering often unlock benefits; coordinate via hub contacts listed on the public website.',
		cta: 'Official site',
		href: LF_SITE
	},
	{
		id: 'circle',
		title: 'Monthly circle',
		text: 'Recurring supporter formats depend on your region’s charity law — mirror whatever Viva con Agua / LF publish in production.',
		cta: 'Official site',
		href: LF_SITE
	}
] as const;

export const joinRoles = [
	{
		title: 'Hub volunteer',
		text: 'Love Foundation hubs self-organise events; roles vary by city — check the official site and hub social channels.',
		time: 'Varies'
	},
	{
		title: 'Artist / performer',
		text: 'Thousands of artists appear in LF’s shuffle roster; pitching happens through hubs and open calls on real channels.',
		time: 'Per event'
	},
	{
		title: 'Workshop host',
		text: 'Workshop formats (e.g. sustainability, club culture) appear across Magdeburg and other hubs in the public event archive.',
		time: 'Seasonal'
	},
	{
		title: 'Radio / Lovecast',
		text: 'THF Radio collaborations and Radiocasts are part of the programme — see love-foundation.org/lovecasts.',
		time: 'Ongoing'
	}
];

