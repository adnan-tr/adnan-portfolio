import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  if (!site) return new Response(null, { status: 404 });
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const homepage = new URL(`${base}/`, site).href.replaceAll('&', '&amp;');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${homepage}</loc></url></urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
