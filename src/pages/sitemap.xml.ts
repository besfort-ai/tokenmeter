import { site } from '@/lib/site';
import { buildSitemap } from '@/lib/public-data';

export const GET = () => new Response(buildSitemap(site.url), { headers: { 'Content-Type': 'application/xml' } });
