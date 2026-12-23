// Small index for the homepage finder; fetched only when someone uses it.
import { odooApps, odooAppHref, formatPrice } from '../../data/odooApps.js';

export const GET = () => new Response(JSON.stringify(odooApps.map((a) => ({
  n: a.name, h: odooAppHref(a), p: formatPrice(a), s: a.summary || a.tagline || '', t: a.tagline || '',
}))), { headers: { 'Content-Type': 'application/json' } });
