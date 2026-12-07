import { spawnSync } from 'node:child_process';
import { readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { setTimeout } from 'node:timers/promises';

const origin = 'https://boombuyonepage.com';
const api = 'https://api.indexnow.org/indexnow';
const publicRoot = new URL('../public/', import.meta.url);

export function sitemapUrls(xml) {
  if (!/<urlset\b/i.test(xml) || /<!DOCTYPE/i.test(xml)) throw Error('Expected the canonical XML urlset');
  const unique = new Set();
  for (const [, raw] of xml.matchAll(/<loc\s*>([^<>]+)<\/loc>/g)) {
    const url = new URL(raw.trim().replaceAll('&amp;', '&'));
    if (url.origin !== origin || url.hash || url.search || url.username || url.password) {
      throw Error('Only public canonical URLs are eligible');
    }
    unique.add(url.href);
  }
  if (!unique.size || unique.size > 10_000) throw Error('Unexpected sitemap size');
  return [...unique];
}

export function indexNowPayload(key, urls) {
  if (!/^[a-f0-9]{32}$/.test(key)) throw Error('Invalid key format');
  return {host:new URL(origin).hostname,key,keyLocation:`${origin}/${key}.txt`,urlList:urls};
}

export function accepted(status){return status===200||status===202}

async function fetchSource(url, media) {
  const response = await fetch(url, {redirect:'error',signal:AbortSignal.timeout(10000), cache:'no-store'});
  if (response.status !== 200 || !media.test(response.headers.get('content-type') || '')) {
    throw Error('Production asset not ready');
  }
  return response.text();
}

async function run(args) {
  if (args.length && args[0] !== '--send' && args[0] !== '--publish') throw Error('Use no arguments for dry run, --send, or --publish -- command [arguments]');
  const mode = args[0];
  if (mode === '--publish') {
    if (args[1] !== '--' || !args[2]) throw Error('Expected publish command after --');
    const child = spawnSync(args[2], args.slice(3), {stdio:'inherit',shell:false});
    if (child.error || child.status !== 0) throw Error('Publish failed; no ping sent');
  }
  const newSitemap = await readFile(new URL('sitemap.xml',publicRoot),'utf8');
  const submitted = sitemapUrls(newSitemap);
  if (!mode) {
    console.log(JSON.stringify({dryRun:true,urlList:submitted}));
    return;
  }
  const keys = (await readdir(publicRoot)).filter(n=>/^[a-f0-9]{32}\.txt$/.test(n));
  if (keys.length !== 1) throw Error('Expected one canonical IndexNow key file');
  const key = keys[0].slice(0,-4);
  if (await readFile(new URL(keys[0],publicRoot),'utf8') !== key) throw Error('IndexNow key file mismatch');
  const payload = indexNowPayload(key, submitted);
  for (let i=0; ;i++) {
    try {
      const liveKey = await fetchSource(payload.keyLocation,/^text\/plain\b/i);
      if (liveKey !== key) throw Error('Live key file mismatch');
      const liveSitemap = await fetchSource(origin+'/sitemap.xml',/^(text|application)\/xml\b/i);
      if(liveSitemap.replaceAll('\r\n','\n').trim()!==newSitemap.replaceAll('\r\n','\n').trim()) {
        throw Error('Live sitemap differs from this release');
      }
      break;
    } catch (error) {
      if(i>=5) throw Error('Could not verify the deployed key file and sitemap; no ping sent', {cause:error});
      await setTimeout(2000 * 2**i);
    }
  }
  const response = await fetch(api,{method:'POST',headers:{'content-type':'application/json; charset=utf-8'},body:JSON.stringify(payload),redirect:'error',signal:AbortSignal.timeout(15000)});
  console.log(JSON.stringify({status:response.status,accepted:accepted(response.status),submitted:submitted.length,time:new Date().toISOString()}));
  if (!accepted(response.status)) process.exitCode = 1;
}
if(process.argv[1]===fileURLToPath(import.meta.url)) run(process.argv.slice(2)).catch(e=>{console.error(e.message); process.exitCode=1});
