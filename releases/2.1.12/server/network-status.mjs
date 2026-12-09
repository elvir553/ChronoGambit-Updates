// A configured origin is not evidence that the remote service is reachable.
export function makeNetworkStatus(remote, version, fetcher=fetch, ttl=15000){
 let saved,expires=0,inflight;
 return async function networkStatus(){
  if(!remote)return {networkMode:process.env.CHRONO_HEALTH_TOKEN?'local':'server',serverBuild:version.build,serverVersion:version.version,compatibleRules:true,online:true};
  if(saved&&Date.now()<expires)return saved;
  if(inflight)return inflight;
  inflight=(async()=>{let result={networkMode:'remote',online:false,serverBuild:null,serverVersion:null,compatibleRules:false};try{const r=await fetcher(new URL('/api/client-version',remote),{signal:AbortSignal.timeout(2500),redirect:'error',cache:'no-store'});if(!r.ok)result.reason='HTTP '+r.status;if(r.ok){const v=await r.json();if(typeof v.build==='string'&&/^[a-f0-9]{12}$/.test(v.build)&&typeof v.version==='string'&&/^\d+\.\d+\.\d+$/.test(v.version)){result={...result,online:true,serverBuild:v.build,serverVersion:v.version,compatibleRules:v.rules===version.rules||v.build===version.build};}}}catch(error){const code=error?.cause?.code||error?.code||error?.name;result.reason=['ENOTFOUND','EAI_AGAIN'].includes(code)?'DNS':/CERT|TLS|SSL/.test(String(code))?'TLS':code==='TimeoutError'?'TIMEOUT':'NETWORK';}saved=result;expires=Date.now()+ttl;return result;})();try{return await inflight;}finally{inflight=null;}
 };
}
