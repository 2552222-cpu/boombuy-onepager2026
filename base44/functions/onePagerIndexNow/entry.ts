import { createClientFromRequest } from 'npm:@base44/sdk@0.8.64';
const origin = 'https://boombuyonepage.com';
const key = '23d69ba4d29af64acbfb71ef8f3a9212';
const endpoint = 'https://api.indexnow.org/indexnow';
const keyUrl = origin + '/' + key + '.txt';

function canonicalUrls(xml) {
  if (!/<urlset\b/i.test(xml) || /<!DOCTYPE/i.test(xml)) throw Error('invalid_sitemap');
  const urls = [...new Set([...xml.matchAll(/<loc\s*>([^<>]+)<\/loc>/g)].map(m => m[1].trim().replaceAll('&amp;', '&')))];
  if (!urls.length || urls.length > 100) throw Error('invalid_url_count');
  for (const value of urls) {
    const u = new URL(value);
    if (u.origin !== origin || u.search || u.hash || u.username || u.password ||
        /^\/(admin|join|results)(\/|$)/i.test(u.pathname)) throw Error('nonpublic_url');
  }
  return urls;
}
async function publicText(url, type) {
  const r = await fetch(url, {cache:'no-store',redirect:'manual',signal:AbortSignal.timeout(10000)});
  if (r.status !== 200 || !type.test(r.headers.get('content-type') || '')) throw Error('asset_http_' + r.status);
  return r.text();
}
async function fingerprint(url) {
  const html = await publicText(url, /^text\/html\b/i);
  const stable = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<!--[^]*?-->/g,'').replace(/\s+/g,' ').trim();
  const bytes = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(stable));
  return [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2,'0')).join('');
}
export default async function(req) {
  if (req.method !== 'POST') return Response.json({error:'method_not_allowed'},{status:405});
  const client = createClientFromRequest(req);
  const actor = await client.auth.me().catch(() => null);
  if (!actor || actor.role !== 'admin') return Response.json({error:'not_authorized'},{status:403});
  const args = await req.json().catch(() => ({}));
  let stage = 'assets';
  try {
    const [publishedKey,xml] = await Promise.all([
      publicText(keyUrl,/^text\/plain\b/i),
      publicText(origin + '/sitemap.xml',/^(application|text)\/xml\b/i)
    ]);
    if (publishedKey !== key) throw Error('key_mismatch');
    const urls = canonicalUrls(xml);
    stage = 'fingerprints';
    const signatures = {};
    for (let i=0;i<urls.length;i+=3) {
      const batch=urls.slice(i,i+3);
      const values=await Promise.all(batch.map(fingerprint));
      batch.forEach((u,j)=>{signatures[u]=values[j];});
    }
    stage = 'state';
    const records = await client.asServiceRole.entities.IndexNowCrawlState.filter({host:'boombuyonepage.com'},'-updated_date',2);
    const rows = Array.isArray(records) ? records : records.items;
    if (!Array.isArray(rows) || rows.length > 1) throw Error('ambiguous_state');
    const old = rows[0];
    if (!old) return Response.json({accepted:false,error:'baseline_required',checked:urls.length,submitted:0},{status:409});
    const before = old.signatures || {};
    const changed = urls.filter(u=>before[u]!==signatures[u]);
    const removed = Object.keys(before).filter(u=>!Object.hasOwn(signatures,u) && u.startsWith(origin+'/'));
    const urlList=[...changed,...removed];
    if (args.dry_run === true || !urlList.length) {
      return Response.json({accepted:false,state:args.dry_run===true?'dry_run':'unchanged',checked:urls.length,changed:urlList.length,submitted:0});
    }
    stage='submission';
    const r=await fetch(endpoint,{method:'POST',headers:{'content-type':'application/json; charset=utf-8'},
      body:JSON.stringify({host:'boombuyonepage.com',key,keyLocation:keyUrl,urlList}),
      redirect:'manual',signal:AbortSignal.timeout(15000)});
    if (![200,202].includes(r.status)) return Response.json({accepted:false,status:r.status,submitted:0},{status:502});
    stage='save_receipt';
    await client.asServiceRole.entities.IndexNowCrawlState.update(old.id,{host:'boombuyonepage.com',signatures,submitted_at:new Date().toISOString(),last_http_status:r.status});
    return Response.json({accepted:true,status:r.status,submitted:urlList.length,indexed:false});
  } catch(error) {
    console.error(JSON.stringify({operation:'onePagerIndexNow',stage,error:String(error.message).slice(0,180)}));
    return Response.json({accepted:false,error:'assets_or_service_unavailable',stage,submitted:0,reason:stage==='assets'?String(error.message).slice(0,180):'see_internal_log'},{status:503});
  }
}

