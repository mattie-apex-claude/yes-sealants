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
		slug: 'bradford',
		name: 'Bradford',
		seoTitle: 'Mastic & Silicone Sealant in Bradford | Yes Sealants',
		metaDescription: 'Bradford based mastic and silicone sealant specialist. Bathroom resealing, window and door mastic, kitchens, cut out and reseal and commercial work. Free quotes.',
		heading: 'Mastic and silicone sealant in Bradford.',
		intro: 'Yes Sealants is based in Bradford, so this is home ground. We seal bathrooms, kitchens, windows and doors for homeowners, landlords, builders and commercial sites right across the district.',
		body: [
			'Bradford has thousands of stone terraces and back to backs alongside newer estates and converted mills. Old stone openings rarely sit square, so window and door mastic needs careful preparation to stay weathertight, and bathrooms in older rented homes often need failed silicone cut out and replaced between tenants.',
			'Because we are local, we can usually get out to Bradford jobs quickly, whether it is a single bath reseal, a set of window frames or sealant across a new build or refurbishment.',
			'Every job starts with removing old or failed sealant and preparing the joint, then the right sealant is applied and tooled to a neat, even line.',
		],
		nearby: ['Shipley', 'Bingley', 'Pudsey', 'Keighley', 'Cleckheaton'],
	},
	{
		slug: 'shipley',
		name: 'Shipley',
		seoTitle: 'Mastic & Silicone Sealant in Shipley | Yes Sealants',
		metaDescription: 'Mastic and silicone sealing in Shipley, Saltaire, Baildon and Windhill. Bathroom resealing, window and door mastic and kitchens. Local, from our Bradford base.',
		heading: 'Mastic and silicone sealant in Shipley.',
		intro: 'Yes Sealants covers Shipley, Saltaire, Baildon and Windhill, a few minutes from our Bradford base, for bathroom, kitchen, window and door sealing.',
		body: [
			'Shipley and Saltaire are full of stone terraces and older properties, many in conservation areas, where neat work around original openings matters. Mastic around windows and doors takes the brunt of the weather here and often cracks or comes away from the stone.',
			'We cut out the old sealant, clean and dry the joint and apply a sealant suited to the surface, finishing it to a tidy line that looks right on older homes as well as new ones.',
		],
		nearby: ['Bradford', 'Bingley', 'Keighley', 'Guiseley'],
	},
	{
		slug: 'bingley',
		name: 'Bingley',
		seoTitle: 'Mastic & Silicone Sealant in Bingley | Yes Sealants',
		metaDescription: 'Mastic and silicone sealing in Bingley, Cottingley, Crossflatts and Wilsden. Bathroom resealing, windows and doors, kitchens and cut out and reseal.',
		heading: 'Mastic and silicone sealant in Bingley.',
		intro: 'Yes Sealants works across Bingley, Cottingley, Crossflatts and Wilsden, sealing bathrooms, kitchens, windows and doors for homeowners and landlords.',
		body: [
			'Bingley has a mix of stone cottages, Victorian terraces and newer family homes up the valley. Damp, exposed spots mean external mastic can fail sooner than it should, and bathroom silicone that has gone black or lifted is one of the most common jobs we get asked about.',
			'Failed sealant is removed completely rather than covered over, the joint is prepared properly and fresh sealant is applied so it bonds and lasts.',
		],
		nearby: ['Shipley', 'Keighley', 'Bradford'],
	},
	{
		slug: 'keighley',
		name: 'Keighley',
		seoTitle: 'Mastic & Silicone Sealant in Keighley | Yes Sealants',
		metaDescription: 'Mastic and silicone sealing in Keighley, Silsden, Haworth and Steeton. Bathroom resealing, window and door mastic, kitchens and commercial sealing.',
		heading: 'Mastic and silicone sealant in Keighley.',
		intro: 'Yes Sealants covers Keighley and nearby Silsden, Haworth and Steeton for domestic and commercial sealant work.',
		body: [
			'Keighley and the surrounding villages are mostly stone built, with plenty of terraces and older properties on exposed hillsides. Wind driven rain finds any gap around a window or door, so sound external mastic makes a real difference here.',
			'Inside, we reseal baths, showers and kitchens, cutting out mouldy or cracked silicone and leaving a clean, even finish that is easy to keep clean.',
		],
		nearby: ['Bingley', 'Shipley', 'Ilkley'],
	},
	{
		slug: 'pudsey',
		name: 'Pudsey',
		seoTitle: 'Mastic & Silicone Sealant in Pudsey | Yes Sealants',
		metaDescription: 'Mastic and silicone sealing in Pudsey, Calverley, Farsley and Stanningley. Bathroom resealing, windows and doors, kitchens and new build sealant.',
		heading: 'Mastic and silicone sealant in Pudsey.',
		intro: 'Yes Sealants works across Pudsey, Calverley, Farsley and Stanningley, between our Bradford base and Leeds, for homes, landlords and builders.',
		body: [
			'Pudsey and the surrounding area mix older stone terraces with plenty of newer housing. That means a steady run of bathroom and kitchen reseals in older homes, and clean, consistent sealant on new builds and refurbishments for builders.',
			'Each joint is prepared before sealing and finished to the same neat standard, whether it is one shower tray or a whole house of windows.',
		],
		nearby: ['Bradford', 'Leeds', 'Horsforth', 'Morley'],
	},
	{
		slug: 'brighouse',
		name: 'Brighouse',
		seoTitle: 'Mastic & Silicone Sealant in Brighouse | Yes Sealants',
		metaDescription: 'Mastic and silicone sealing in Brighouse, Rastrick, Hipperholme and Elland. Bathroom resealing, window and door mastic and kitchens. Free quotes.',
		heading: 'Mastic and silicone sealant in Brighouse.',
		intro: 'Yes Sealants covers Brighouse, Rastrick, Hipperholme and Elland for bathroom, kitchen, window and door sealing.',
		body: [
			'Brighouse has stone terraces and older homes near the town centre and canal, with newer estates on the edges. Window and door mastic on older stonework often needs cutting out and redoing, and landlords regularly need bathrooms resealed between tenancies.',
			'We remove the old sealant, prepare the joint properly and apply the right sealant for the surface, leaving a tidy, watertight finish.',
		],
		nearby: ['Halifax', 'Huddersfield', 'Cleckheaton'],
	},
	{
		slug: 'cleckheaton',
		name: 'Cleckheaton',
		seoTitle: 'Mastic & Silicone Sealant in Cleckheaton | Yes Sealants',
		metaDescription: 'Mastic and silicone sealing in Cleckheaton, Heckmondwike, Liversedge and Birkenshaw. Bathrooms, windows and doors, kitchens and commercial units.',
		heading: 'Mastic and silicone sealant in Cleckheaton.',
		intro: 'Yes Sealants works across Cleckheaton, Heckmondwike, Liversedge and Birkenshaw, a short drive from Bradford, for homes and commercial units.',
		body: [
			'The Spen Valley has a lot of older terraced housing alongside industrial and commercial units near the M62. We reseal bathrooms and kitchens in homes and rentals, and seal around windows, doors and cladding on commercial buildings.',
			'Old or failed sealant is always cut out first, the joint is cleaned and prepared, and new sealant is applied to a neat, consistent line.',
		],
		nearby: ['Bradford', 'Brighouse', 'Batley', 'Dewsbury'],
	},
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
