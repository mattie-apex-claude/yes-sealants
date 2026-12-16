// Extra content for each service's own page at /services/<path>/.
// Keyed by the service slug in siteContent.ts.

export interface ServicePage {
	path: string;
	name: string;
	seoTitle: string;
	metaDescription: string;
	heading: string;
	intro: string;
	body: string[];
	faqs: { q: string; a: string }[];
}

export const servicePages: Record<string, ServicePage> = {
	bathrooms: {
		path: 'bathroom-sealant',
		name: 'Bathroom sealant',
		seoTitle: 'Bath & Shower Resealing, Silicone Sealant Bradford | Yes Sealants',
		metaDescription: 'Bath, shower tray, basin and wet room silicone sealing and resealing in Bradford, Leeds and across West Yorkshire. Old sealant removed first. Free quotes.',
		heading: 'Bathroom sealant and resealing in Bradford.',
		intro: 'Silicone around baths, shower trays, screens and basins is the first thing to fail in a bathroom. Once it splits or lifts, water gets behind tiles and under trays, causing damp, mould and damage to ceilings below.',
		body: [
			'Every bathroom job starts with removing the old or failed silicone and cleaning the joint, because new sealant will not bond properly to old. The joint is then dried, prepared and sealed with a sanitary grade silicone, tooled to a clean, even line.',
			'We seal new bathrooms and en suites for homeowners, bathroom fitters and builders, and reseal existing bathrooms where the sealant has gone black, split or come away. Work covers Bradford, Leeds, Huddersfield, Halifax, Wakefield and the surrounding towns.',
			'Whether you need a bath reseal, a shower reseal, new silicone around a shower tray or screen, or mouldy bathroom silicone replaced, it is the same careful process. If you are searching for bath sealant, shower sealant or silicone sealant in Bradford, Shipley, Bingley or Keighley, we can help.',
		],
		faqs: [
			{ q: 'How do I know my bathroom needs resealing?', a: 'Black mould that will not clean off, sealant that is cracked, shrinking or peeling, or water marks under the bath or shower are all signs the seal has failed.' },
			{ q: 'Do you remove the old silicone first?', a: 'Yes. Old sealant is cut out and the joint is cleaned and dried before new silicone is applied. Sealing over old silicone does not bond and fails quickly.' },
			{ q: 'What sealant do you use in bathrooms?', a: 'A sanitary grade, mould resistant silicone made for baths, showers and wet areas.' },
			{ q: 'How long before I can use the bath or shower?', a: 'Silicone needs time to cure before it gets wet. We will tell you how long to leave it for the product used on your job.' },
			{ q: 'Do you work for bathroom fitters and builders?', a: 'Yes. We seal new bathrooms and en suites for fitters, builders and developers as well as homeowners.' },
		],
	},
	'windows-doors': {
		path: 'window-door-sealant',
		name: 'Window and door sealant',
		seoTitle: 'Window Sealant & Frame Mastic in Bradford | Yes Sealants',
		metaDescription: 'Mastic sealing around window frames, door frames and thresholds, inside and out, for homes and commercial properties in Bradford and West Yorkshire.',
		heading: 'Window and door mastic sealing in Bradford.',
		intro: 'The joint where a window or door frame meets the wall has to keep out wind and rain while allowing the frame and building to move. Cracked, shrunk or missing mastic lets in draughts and water.',
		body: [
			'Old mastic is cut out where needed, the joint is checked and prepared, and new sealant is applied in a neat, even bead around the frame. Inside, it gives a clean finish where the frame meets plaster or reveals. Outside, it weatherproofs the joint against brick, render or stone.',
			'We seal new window and door installations for fitters and builders, and reseal existing frames for homeowners and landlords across Bradford, Leeds and West Yorkshire.',
			'We seal uPVC, aluminium and timber windows, patio and bi-fold doors, front doors and conservatories. If you are looking for window sealant, window frame mastic or door frame sealant in Bradford or nearby, we can come out and quote.',
		],
		faqs: [
			{ q: 'Why is my window letting in draughts or water?', a: 'The mastic around the frame often cracks, shrinks or comes away over time, especially on south facing or exposed walls. Cutting it out and resealing usually solves it.' },
			{ q: 'Do you seal inside and outside the frame?', a: 'Yes. We seal external frame perimeters to weatherproof them and internal joints for a neat finish against plaster and reveals.' },
			{ q: 'Do you work with window fitters?', a: 'Yes. We seal new window and door installations for fitters, builders and developers.' },
			{ q: 'Can you match the sealant to my frames?', a: 'Sealant comes in a range of colours to suit white, grey, black and wood effect frames. Tell us your frame colour when you ask for a quote.' },
		],
	},
	'internal-sealant': {
		path: 'internal-sealant',
		name: 'Internal sealant',
		seoTitle: 'Kitchen Worktop & Sink Sealant, Floors & Skirting Bradford | Yes Sealants',
		metaDescription: 'Neat sealant lines around kitchen worktops, splashbacks, floors and skirting for homes and fit outs in Bradford, Leeds and across West Yorkshire.',
		heading: 'Internal sealant for kitchens, floors and skirting.',
		intro: 'Internal sealant finishes the joints where two surfaces meet, such as worktop to wall, splashback to worktop and floor to skirting. A clean line makes a room look finished, while a messy or failed one spoils new work.',
		body: [
			'Each joint is prepared and the sealant is tooled to a clean, consistent edge. In kitchens this keeps water away from worktop edges and the wall behind. Around floors and skirting it hides expansion gaps on LVT, laminate and wood floors and stops dirt collecting at the edges.',
			'We work for homeowners after new kitchens or floors, and for builders and fit out contractors finishing commercial interiors across Bradford and West Yorkshire.',
			'Common jobs include kitchen worktop sealant, sink and hob resealing, upstand and splashback joints, LVT and laminate floor sealant along skirting, and sealant around stairs and door linings. If you need kitchen sealant or worktop silicone replaced in Bradford, we can usually match the existing colour.',
		],
		faqs: [
			{ q: 'Do you seal kitchen worktops and sinks?', a: 'Yes. We seal worktop to wall joints, upstands, splashbacks and sink surrounds.' },
			{ q: 'Can you seal between my new floor and skirting?', a: 'Yes. We seal floor to skirting joints on LVT, laminate, wood and tiled floors, hiding the expansion gap and giving a finished look.' },
			{ q: 'Will the sealant match my worktop or skirting?', a: 'We choose a sealant colour to suit the surfaces so the joint blends in. Tell us the colours when you ask for a quote.' },
			{ q: 'Do you do commercial fit out work?', a: 'Yes. We finish internal joints for builders and fit out contractors on commercial projects.' },
		],
	},
	'external-sealant': {
		path: 'external-sealant',
		name: 'External sealant',
		seoTitle: 'External Mastic Sealant in Bradford & West Yorkshire | Yes Sealants',
		metaDescription: 'External mastic sealing around window and door frames, wall junctions and movement joints for homes and commercial buildings in Bradford and West Yorkshire.',
		heading: 'External mastic sealant in Bradford and West Yorkshire.',
		intro: 'External joints take the worst of the weather and the most movement. Mastic around frames, openings and wall junctions keeps water out of the building, but sun, frost and rain wear it down over time.',
		body: [
			'Suitable joints are prepared and sealed with an exterior grade sealant that stays flexible as the building moves and the seasons change. We seal around window and door frames, at wall and frame junctions and in external movement joints.',
			'Work covers houses, extensions, new builds and commercial buildings in Bradford, Leeds, Huddersfield and the surrounding area.',
			'This includes external mastic around windows and doors, mastic pointing, expansion and movement joints in brickwork and render, and sealant around soffits, fascias and cladding. If you are searching for external mastic sealant or an outdoor sealant contractor in Bradford, get in touch.',
		],
		faqs: [
			{ q: 'How long does external mastic last?', a: 'It depends on exposure and the product used. Joints facing the weather wear faster, so check them for cracks or gaps every year or two.' },
			{ q: 'Can external sealant be applied in winter?', a: 'Sealant needs dry joints and suitable temperatures to bond, so external work depends on the weather. We will advise on timing when we quote.' },
			{ q: 'Do you seal movement joints in brickwork?', a: 'Yes. We seal external movement joints as well as frame perimeters and wall junctions.' },
			{ q: 'Do you work on new builds and commercial buildings?', a: 'Yes. We work for homeowners, builders, developers and commercial property owners.' },
		],
	},
	'cut-out-reseal': {
		path: 'cut-out-reseal',
		name: 'Cut out and reseal',
		seoTitle: 'Sealant Replacement, Cut Out & Reseal in Bradford | Yes Sealants',
		metaDescription: 'Worn, split or mouldy sealant cut out and replaced on baths, showers, kitchens, windows and doors. Homeowners and landlords in Bradford and West Yorkshire.',
		heading: 'Cut out and reseal in Bradford.',
		intro: 'When sealant goes black, splits or peels away, the only proper fix is to cut it all out and start again. New sealant applied over old does not bond and fails quickly.',
		body: [
			'Old sealant is cut out, the joint is cleaned of residue and dried, and fresh sealant is applied in a neat, even line. It is a quick way to make a bathroom or kitchen look clean again and to stop water getting where it should not.',
			'It is one of our most common jobs for homeowners, landlords and letting agents in Bradford and nearby towns, on baths, showers, kitchens, windows and doors.',
			'Sealant replacement is the most common job we do. If your silicone or mastic has gone black, cracked, shrunk or come away, we remove it completely and replace it, whether it is a bath, shower, kitchen worktop, sink or window frame in Bradford and across West Yorkshire.',
		],
		faqs: [
			{ q: 'Can you not just seal over the old sealant?', a: 'No. New sealant does not bond to old silicone, so sealing over it fails quickly and traps mould underneath. It all needs to be cut out first.' },
			{ q: 'Do you work for landlords and letting agents?', a: 'Yes. We reseal bathrooms, kitchens, windows and doors in rental properties between tenancies or as part of maintenance.' },
			{ q: 'Can you do several rooms in one visit?', a: 'Yes. Tell us everything that needs doing when you ask for a quote and we will price it as one job.' },
			{ q: 'How long before I can use the room?', a: 'Sealant needs time to cure before it gets wet or is cleaned. We will tell you how long for the product used.' },
		],
	},
	commercial: {
		path: 'commercial-sealant',
		name: 'Commercial sealant',
		seoTitle: 'Commercial Sealant Contractor in Bradford & Leeds | Yes Sealants',
		metaDescription: 'Mastic and silicone sealant for contractors, developers and commercial properties across Bradford, Leeds and West Yorkshire, finished to a consistent standard.',
		heading: 'Commercial sealant contractor in Bradford and Leeds.',
		intro: 'On commercial and new build projects the sealant is one of the last things anyone sees, so it needs to be clean and consistent from the first plot to the last.',
		body: [
			'We prepare and tool joints to the same standard across the whole job, covering window and door frame perimeters, internal fit out joints and external building envelope joints. We work to the main contractor’s programme and leave work areas clean.',
			'Yes Sealants works for main contractors, developers, window installers and commercial property owners in Bradford, Leeds and across West Yorkshire.',
			'We work as a mastic contractor and sealant applicator for builders, developers, fit out companies and facilities managers, on new builds, refurbishments, shopfronts, offices and industrial units in Bradford, Leeds and across West Yorkshire.',
		],
		faqs: [
			{ q: 'Do you work as a subcontractor?', a: 'Yes. We work for main contractors, developers and window installers on new build and refurbishment projects.' },
			{ q: 'What types of commercial joints do you seal?', a: 'Window and door frame perimeters, internal fit out joints, and external building envelope and movement joints.' },
			{ q: 'Which areas do you cover for commercial work?', a: 'We are based in Bradford and cover Leeds and West Yorkshire. Get in touch about projects further afield.' },
		],
	},
};
