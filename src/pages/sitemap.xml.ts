import type { APIRoute } from 'astro';
import { getPosts } from '../news';

// Home plus the published news. New pages outside /novedades/ must be added here.
export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  const paths = ['/', ...(posts.length > 0 ? ['/novedades/'] : []), ...posts.map((post) => `/novedades/${post.id}/`)];
  const urls = paths.map((path) => `<url><loc>${new URL(path, site).href}</loc></url>`).join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
