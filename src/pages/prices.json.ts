import { buildPricesJson } from '@/lib/public-data';

export const GET = () =>
  new Response(JSON.stringify(buildPricesJson()), { headers: { 'Content-Type': 'application/json' } });
