import type { APIRoute } from 'astro';
import { servicePages } from '../data/servicePages';
import { towns } from '../data/towns';

const paths = [
	'/', '/services/',
	...Object.values(servicePages).map((p) => `/services/${p.path}/`),
	'/our-work/', '/reviews/', '/areas-we-cover/',
	...towns.map((t) => `/areas-we-cover/${t.slug}/`), '/contact/', '/privacy-policy/', '/cookie-policy/',
];

export const GET: APIRoute = ({ site }) => {
	const origin = site?.origin ?? 'https://yessealants.co.uk';
	const urls = paths.map((path) => `\t<url><loc>${origin}${path}</loc></url>`).join('\n');
	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
