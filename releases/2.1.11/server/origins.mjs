// A mirror is an explicitly configured origin serving the SAME authoritative database.
// Never trust arbitrary forwarded hosts or allow arbitrary client supplied upstreams.
export function parseOrigin(value){const u=new URL(value);const local=['localhost','127.0.0.1','[::1]'].includes(u.hostname);if((u.protocol!=='https:'&&!(local&&u.protocol==='http:'))||u.username||u.password||u.pathname!=='/'||u.search||u.hash)throw Error('Invalid public origin');return u;}
export function configuredOrigins(primary,extra=''){const all=[parseOrigin(primary),...extra.split(',').map(s=>s.trim()).filter(Boolean).map(parseOrigin)];return [...new Map(all.map(u=>[u.origin,u])).values()];}
export function requestOrigin(host,origins){return origins.find(u=>u.host.toLowerCase()===String(host||'').toLowerCase())||null;}
