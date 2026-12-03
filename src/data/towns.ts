// Town pages at /areas-we-cover/<slug>/. Add real local jobs and photos here as they come in.

export interface Town {
	slug: string;
	name: string;
	seoTitle: string;
	metaDescription: string;
	heading: string;
	intro: string;
	body: string[];
	nearby: string[];
}

export const towns: Town[] = [
	{
		slug: 'leeds',
		name: 'Leeds',
		seoTitle: 'Mastic & Silicone Sealant in Leeds | Yes Sealants',
		metaDescription: 'Mastic and silicone sealing in Leeds for homeowners, landlords, builders and commercial sites. Bathrooms, windows and doors, kitchens and cut out and reseal.',
		heading: 'Mastic and silicone sealant in Leeds.',
		intro: 'Yes Sealants covers Leeds from our Bradford base, sealing bathrooms, kitchens, windows and doors for homeowners, landlords, builders and commercial clients across the city.',
		body: [
			'Leeds has everything from Victorian terraces and back to backs to new build estates and city centre apartments, and each brings its own sealant work. Older homes often need failed mastic cut out and replaced around windows and baths, while new builds and refurbishments need a clean, consistent finish across every room.',
			'Every job starts with removing old or failed sealant and preparing the joint, then applying the right sealant for the job and tooling it to a neat, even line.',
		],
		nearby: ['Pudsey', 'Horsforth', 'Morley', 'Guiseley', 'Otley'],
	},
	{
		slug: 'huddersfield',
		name: 'Huddersfield',
		seoTitle: 'Mastic & Silicone Sealant in Huddersfield | Yes Sealants',
		metaDescription: 'Mastic and silicone sealing in Huddersfield and Kirklees. Bathroom resealing, window and door sealant, kitchens and commercial work. Free quotes.',
		heading: 'Mastic and silicone sealant in Huddersfield.',
		intro: 'Yes Sealants works across Huddersfield and the wider Kirklees area, sealing bathrooms, kitchens, windows and doors for homes and commercial properties.',
		body: [
			'Huddersfield has a lot of stone built homes, where uneven walls and frames make neat sealing harder. Exposed external joints around windows and doors also take a beating from the weather, so cracked or shrinking mastic is common.',
			'We cut out failed sealant, prepare each joint properly and apply sealant suited to the surface, whether that is a bathroom reseal, a new kitchen or a full set of window frames.',
		],
		nearby: ['Brighouse', 'Dewsbury', 'Batley', 'Cleckheaton', 'Halifax'],
	},
	{
		slug: 'halifax',
		name: 'Halifax',
		seoTitle: 'Mastic & Silicone Sealant in Halifax | Yes Sealants',
		metaDescription: 'Mastic and silicone sealing in Halifax and Calderdale for homeowners, landlords and builders. Bathrooms, windows and doors, kitchens and resealing.',
		heading: 'Mastic and silicone sealant in Halifax.',
		intro: 'Yes Sealants covers Halifax and the surrounding Calderdale area, a short drive from our Bradford base, for domestic and commercial sealant work.',
		body: [
			'Halifax is full of stone terraces and older properties, where window and door frames often sit against uneven stonework. Getting a weatherproof, tidy joint there takes careful preparation, and resealing old bathrooms and kitchens is a regular job for landlords and homeowners.',
			'Old sealant is cut out, the joint is cleaned and dried, and fresh sealant is applied in a neat, even line that suits the surface.',
		],
		nearby: ['Brighouse', 'Huddersfield', 'Bradford', 'Keighley'],
	},
	{
		slug: 'wakefield',
		name: 'Wakefield',
		seoTitle: 'Mastic & Silicone Sealant in Wakefield | Yes Sealants',
		metaDescription: 'Mastic and silicone sealing in Wakefield for homes, new builds and commercial sites. Bathroom resealing, window and door sealant and kitchens. Free quotes.',
		heading: 'Mastic and silicone sealant in Wakefield.',
		intro: 'Yes Sealants works across Wakefield and the surrounding towns, sealing bathrooms, kitchens, windows and doors for homeowners, builders and commercial clients.',
		body: [
			'Wakefield has a mix of older terraces and semis alongside a lot of new build development. New homes need sealant finished cleanly around bathrooms, kitchens, floors and frames, and older homes often need failed sealant replaced.',
			'Each joint is prepared before sealing and finished to a clean, consistent standard, whether it is a single bathroom or a full house.',
		],
		nearby: ['Morley', 'Dewsbury', 'Batley', 'Leeds'],
	},
];
