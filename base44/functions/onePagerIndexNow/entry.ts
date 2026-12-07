import { createClientFromRequest } from 'npm:@base44/sdk@0.8.64';

const origin = 'https://boombuyonepage.com';
const sitemapUrl = origin + '/sitemap.xml';
const endpoint = 'https://api.indexnow.org/indexnow';
// IndexNow's host ownership key is public by protocol, not a signing/API credential.
const key = '23d69ba4d29af64acbfb71ef8f3a9212';
const keyUrl = origin + '/' + key + '.txt';

function canonicalUrls(xml) {
  if (!/<urlset\b/i.test(xml) || /<!DOCTYPE/i.test(xml)) throw Error('Invalid sitemap');
  const result = new Set();
  for (const [, raw] of xml.matchAll(/<loc\s*>([^<>]+)<\/loc>/g)) {
    const u = new URL(raw.trim().replaceAll('&amp;', '&'));
    if (u.origin !== origin || u.search || u.hash || u.username || u.password ||
        /^\/(admin|join|results)(\/|$)/i.test(u.pathname)) throw Error('Nonpublic sitemap URL');
    result.add(u.href);
  }
  if (!result.size || result.size > 10_000) throw Error('Invalid URL count');
  return [...result];
}

async function text(url, type) {
  const r = await fetch(url, {cache:'no-store',redirect:'error',signal:AbortSignal.timeout(6000)});
  if (r.status !== 200 || !type.test(r.headers.get('content-type') || '')) throw Error('Missing production asset');
  return r.text();
}

Deno.serve(async req => {
  if (req.method !== 'POST') return Response.json({error:'method_not_allowed'},{status:405});
  const base44 = createClientFromRequest(req);
  const actor = await base44.auth.me().catch(() => null);
  if (!actor || actor.role !== 'admin') return Response.json({error:'not_authorized'},{status:403});
  try {
    const [publishedKey,xml] = await Promise.all([
      text(keyUrl,/^text\/plain\b/i),
      text(sitemapUrl,/^(application|text)\/xml\b/i)
    ]);
    if (publishedKey !== key) throw Error('Key ownership check failed');
    const urlList = canonicalUrls(xml);
    const result = await fetch(endpoint,{
      method:'POST',headers:{'content-type':'application/json; charset=utf-8'},
      body:JSON.stringify({host:'boombuyonepage.com',key,keyLocation:keyUrl,urlList}),
      redirect:'error',signal:AbortSignal.timeout(10000)
    });
    const accepted = [200,202].includes(result.status);
    return Response.json({accepted,status:result.status,submitted:urlList.length},{status:accepted ? 200 : 502});
  } catch {
    return Response.json({accepted:false,error:'assets_or_service_unavailable'},{status:503});
  }
});
