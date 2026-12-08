// Same current client in local, desktop and VPS modes. The old worker remains the authoritative API.
import { readFile, stat } from 'node:fs/promises';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import game from './game-worker.mjs';
import {desktopUpdateStatus} from './update-status.mjs';
import {configuredOrigins} from './origins.mjs';
import {makeNetworkStatus} from './network-status.mjs';
const here = path.dirname(fileURLToPath(import.meta.url));
const web = path.join(here, '..', 'web');
const root = path.join(here, '..');
const port = process.argv[2] || process.env.PORT || '8080';
process.env.PORT = port;
process.env.HOST ??= '127.0.0.1';
process.env.PUBLIC_ORIGIN ??= `http://localhost:${port}`;
process.env.ROOMS_FILE ??= path.join(root, 'data', 'rooms.sqlite');
mkdirSync(path.dirname(process.env.ROOMS_FILE), { recursive: true });
const version = JSON.parse(await readFile(path.join(root, 'version.json'), 'utf8'));
const PAGES = { '/': 'modes.html', '/play': 'index.html', '/join': 'index.html', '/timeline': 'timeline.html', '/download': 'download.html', '/feedback': 'feedback.html' };
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json', '.json': 'application/json', '.mjs': 'text/javascript; charset=utf-8', '.sql': 'application/octet-stream', '.exe': 'application/octet-stream', '.apk': 'application/octet-stream' };
const original = game.fetch.bind(game);
const remote = process.env.CHRONO_REMOTE_API ? new URL(process.env.CHRONO_REMOTE_API) : null;
if (remote && (remote.protocol !== 'https:' || remote.username || remote.password || remote.pathname !== '/' || remote.search || remote.hash)) throw new Error('CHRONO_REMOTE_API must be an HTTPS origin');
const getNetworkStatus=makeNetworkStatus(remote,version);
const publicOrigins=configuredOrigins(process.env.PUBLIC_ORIGIN,process.env.PUBLIC_MIRRORS);
const feed = process.env.CHRONO_UPDATE_DIR ? path.resolve(process.env.CHRONO_UPDATE_DIR) : null;
const headers = {'x-content-type-options':'nosniff','x-chrono-build':version.build,'referrer-policy':'no-referrer','cache-control':'no-store','content-security-policy':"default-src 'self'; frame-ancestors 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'"+publicOrigins.filter(u=>u.protocol==='https:').map(u=>' '+u.origin).join('')+"; worker-src 'self'; child-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'"};
async function staticFile(request,base,rel,extra={}) {
  const file=path.resolve(base,rel);
  if (!file.startsWith(base+path.sep)) return null;
  try { const info=await stat(file); if(!info.isFile()) return null;
    return new Response(request.method==='HEAD'?null:await readFile(file),{headers:{...headers,'content-type':TYPES[path.extname(file)]??'application/octet-stream','content-length':String(info.size),...extra}});
  } catch {return null;}
}
game.fetch = async (request, env, ctx) => {
  const url = new URL(request.url);
  if (url.pathname === '/_desktop/health' && request.method === 'GET') return process.env.CHRONO_HEALTH_TOKEN && request.headers.get('x-chrono-health')===process.env.CHRONO_HEALTH_TOKEN ? Response.json({build:version.build,version:version.version}) : new Response(null,{status:404});
  if (url.pathname === '/api/desktop-update-status' && request.method === 'GET') {
    if (!process.env.CHRONO_HEALTH_TOKEN) return Response.json({state:'not-desktop'},{status:404,headers:{'cache-control':'no-store'}});
    if (request.headers.has('origin') && request.headers.get('origin') !== url.origin) return Response.json({error:'bad_origin'},{status:403});
    return Response.json(await desktopUpdateStatus(version),{headers:{'cache-control':'no-store'}});
  }
  if (url.pathname === '/api/connectivity' && request.method === 'GET') {
    const origin=request.headers.get('origin');const cors=origin&&publicOrigins.some(u=>u.origin===origin)?{'access-control-allow-origin':origin,vary:'Origin'}:{};
    return Response.json({...(await getNetworkStatus()),mirrors:remote?[]:publicOrigins.filter(u=>u.protocol==='https:'&&u.origin!==url.origin).map(u=>u.origin)},{headers:{'cache-control':'no-store',...cors}});
  }
  if (url.pathname === '/api/client-version' && request.method === 'GET') return Response.json({build:version.build,version:version.version,rules:version.rules,...await getNetworkStatus()},{headers:{'cache-control':'no-store'}});
  // In desktop mode online calls use one explicitly configured game host. Never fall back to a different database on network failure.
  if (remote && url.pathname.startsWith('/api/')) {
    if (request.headers.has('origin') && request.headers.get('origin') !== url.origin) return Response.json({error:'bad_origin'},{status:403});
    const h=new Headers({'origin':remote.origin});
    for (const name of ['authorization','content-type','accept']) if(request.headers.has(name))h.set(name,request.headers.get(name));
    try {
      const target=new URL(url.pathname+url.search,remote.origin);
      if(target.origin!==remote.origin) throw new Error('invalid path');
      const response=await fetch(target,{method:request.method,headers:h,body:request.method==='POST'?request.body:undefined,duplex:request.method==='POST'?'half':undefined,redirect:'error',signal:AbortSignal.timeout(7000)});
      const out=new Headers({'cache-control':'no-store'});for(const n of ['content-type','retry-after','cf-ray','cf-mitigated'])if(response.headers.has(n))out.set(n,response.headers.get(n));
      return new Response(response.body,{status:response.status,headers:out});
    } catch {return Response.json({error:'service_unavailable'},{status:503});}
  }
  if (['GET','HEAD'].includes(request.method) && url.pathname==='/downloads/chronogambit-android.apk') {
    return feed&&await staticFile(request,feed,'chronogambit-android.apk',{'content-disposition':'attachment; filename="chronogambit-android.apk"','content-type':'application/vnd.android.package-archive'}) || new Response('Android installer has not been published',{status:404,headers});
  }
  if (['GET','HEAD'].includes(request.method) && url.pathname==='/downloads/chronogambit-windows-x64.exe') {
    const installer=feed&&await staticFile(request,feed,'Install_ChronoGambit.exe',{'content-disposition':'attachment; filename="Install_ChronoGambit.exe"'});
    return installer||new Response('Windows installer has not been published on this server yet',{status:404,headers});
  }
  if (['GET','HEAD'].includes(request.method) && url.pathname.startsWith('/desktop-updates/')) {
    const rel=url.pathname.slice('/desktop-updates/'.length);
    if (!feed || !/^(?:manifest\.json|releases\/\d+\.\d+\.\d+\/[A-Za-z0-9._/-]+)$/.test(rel) || rel.split('/').some(x=>x==='..'||x==='.')) return new Response(null,{status:404});
    return await staticFile(request,feed,rel,{'cache-control':'no-store'})??new Response(null,{status:404});
  }
  if (['GET','HEAD'].includes(request.method) && !url.pathname.startsWith('/api/') && !url.pathname.startsWith('/downloads/')) {
    let rel;
    try{rel=(url.pathname==='/'&&url.searchParams.has('room')?'index.html':PAGES[url.pathname])??decodeURIComponent(url.pathname).replace(/^\/+/, '');}catch{return new Response(null,{status:400});}
    const immutable=rel.startsWith(`assets/${version.build}/`);
    const result=await staticFile(request,web,rel,immutable?{"cache-control":"public, max-age=31536000, immutable"}:{});
    if(result){
      if((remote||publicOrigins.length>1)&&request.method==='GET'&&result.headers.get('content-type')?.startsWith('text/html')){
        const body=(await result.text()).replace(/<head(?:\s[^>]*)?>/i,tag=>tag+(remote?'<meta name="chrono-public-origin" content="'+remote.origin+'">':'')+publicOrigins.filter(u=>u.protocol==='https:'&&u.origin!==url.origin).map(u=>'<meta name="chrono-mirror" content="'+u.origin+'">').join(''));
        const out=new Headers(result.headers);out.delete('content-length');return new Response(body,{headers:out});
      }
      return result;
    }
    // Never serve an old UI or asset from the recovery bundle if the current version is missing it.
    if(url.pathname!=='/feedback/inbox')return new Response('Страница не найдена',{status:404,headers});
  }
  return original(request,env,ctx);
};
await import('./server.mjs');
