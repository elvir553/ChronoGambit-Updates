import crypto from 'node:crypto';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
const MAX=100*1024*1024,MAX_FILES=400;
const versionOK=v=>typeof v==='string'&&/^\d{1,5}\.\d{1,5}\.\d{1,5}$/.test(v);
function compare(a,b){if(!versionOK(a)||!versionOK(b))throw Error('Invalid version');const x=a.split('.').map(Number),y=b.split('.').map(Number);return x.findIndex((v,i)=>v!==y[i])<0?0:Math.sign(x[x.findIndex((v,i)=>v!==y[i])]-y[x.findIndex((v,i)=>v!==y[i])]);}
const allowed=p=>typeof p==='string'&&p.length<=220&&/^[A-Za-z0-9._/-]+$/.test(p)&&p.split('/').every(x=>x&&x!=='.'&&x!=='..'&&!x.endsWith('.')&&!/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(x))&&(p==='version.json'||/^web\/.+/.test(p)||/^server\/(?:[A-Za-z0-9_.-]+\.mjs|worker-assets\.json|drizzle\/[A-Za-z0-9_.-]+\.sql)$/.test(p));
function canonical(m){return JSON.stringify({format:m.format,version:m.version,build:m.build,files:m.files.map(f=>({path:f.path,size:f.size,sha256:f.sha256}))});}
function verifyManifest(m,key){
 if(!m||m.format!==1||!versionOK(m.version)||!/^[a-f0-9]{12}$/.test(m.build)||!Array.isArray(m.files)||m.files.length<4||m.files.length>MAX_FILES||typeof m.signature!=='string')throw Error('Invalid manifest');
 let sum=0;const seen=new Set();for(const f of m.files){if(!f||!allowed(f.path)||seen.has(f.path.toLowerCase())||!Number.isSafeInteger(f.size)||f.size<0||f.size>MAX||!/^[a-f0-9]{64}$/.test(f.sha256))throw Error('Invalid release file');seen.add(f.path.toLowerCase());sum+=f.size;}
 if(sum>MAX||!['version.json','web/modes.html','server/dev.mjs','server/server.mjs','server/game-worker.mjs','server/engine42.mjs','server/worker-assets.json'].every(p=>seen.has(p)))throw Error('Incomplete release');
 const publicKey=crypto.createPublicKey(key);if(publicKey.asymmetricKeyType!=='ed25519'||!crypto.verify(null,Buffer.from(canonical(m)),publicKey,Buffer.from(m.signature,'base64')))throw Error('Invalid release signature');return m;
}
function checkFeed(feed,allowHttp=false){const url=new URL(feed);if(url.username||url.password||url.search||url.hash||!(url.protocol==='https:'||(allowHttp&&url.protocol==='http:'&&['127.0.0.1','localhost'].includes(url.hostname))))throw Error('HTTPS update feed required');return new URL(url.href.replace(/\/?$/,'/'));}

export async function desktopUpdateStatus(version,{profile=process.env.APPDATA,fetcher=fetch}={}) {
 const result={installed:version.version,latest:null,state:'not-configured'};
 if(!profile)return result;
 let cfg;
 try {cfg=JSON.parse(await readFile(path.join(profile,'ChronoGambitDesktop','update-config.json'),'utf8'));}
 catch(e){return {...result,state:e.code==='ENOENT'?'not-configured':'invalid-config'};}
 if(!cfg.feed||!cfg.publicKey)return result;
 let url;
 try {url=new URL('manifest.json',checkFeed(cfg.feed));}catch{return {...result,state:'invalid-config'};}
 try {
  const r=await fetcher(url,{redirect:'error',cache:'no-store',signal:AbortSignal.timeout(8000)});
  if(!r.ok||!r.body)return {...result,state:'unavailable'};
  const chunks=[];let size=0;
  for await(const chunk of r.body){size+=chunk.length;if(size>512*1024)return {...result,state:'rejected'};chunks.push(chunk);}
  let m;try{m=verifyManifest(JSON.parse(Buffer.concat(chunks).toString('utf8')),cfg.publicKey);}catch{return {...result,state:'rejected'};}
  return {...result,latest:m.version,state:compare(m.version,version.version)>0?'available':'current'};
 }catch{return {...result,state:'unavailable'};}
}
