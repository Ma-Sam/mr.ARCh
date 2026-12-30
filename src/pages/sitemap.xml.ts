import type { APIRoute } from 'astro';
import { routes, url } from '../content';

export const GET: APIRoute = ({site}) => {
  const links = site ? routes.filter(route => route.page !== '404').map(({lang,path}) =>
    `<url><loc>${new URL(url(lang,path),site)}</loc></url>`) : [];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${links.join('')}</urlset>`, {headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
