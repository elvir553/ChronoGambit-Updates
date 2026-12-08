import { createServer } from 'node:http';
import { readFileSync, readdirSync } from 'node:fs';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { DatabaseSync } from 'node:sqlite';
import game from './game-worker.mjs';

const publicUrl = new URL(process.env.PUBLIC_ORIGIN ?? 'http://127.0.0.1:3000');
const local = ['localhost', '127.0.0.1', '[::1]'].includes(publicUrl.hostname);
if ((!local || publicUrl.protocol !== 'http:') && publicUrl.protocol !== 'https:' ||
    publicUrl.pathname !== '/' || publicUrl.search || publicUrl.hash || publicUrl.username || publicUrl.password) {
  throw new Error('PUBLIC_ORIGIN must be the HTTPS origin of the public website');
}
const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? '127.0.0.1';
const sqlite = new DatabaseSync(process.env.ROOMS_FILE ?? './rooms.sqlite');
sqlite.exec('PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000;');
const dir=new URL('./drizzle/',import.meta.url);
sqlite.exec('CREATE TABLE IF NOT EXISTS applied_migrations(name TEXT PRIMARY KEY)');
for(const name of readdirSync(dir).filter(n=>n.endsWith('.sql')).sort()){
 if(sqlite.prepare('SELECT name FROM applied_migrations WHERE name=?').get(name))continue;
 sqlite.exec('BEGIN IMMEDIATE');
 try{sqlite.exec(readFileSync(new URL(name,dir),'utf8'));sqlite.prepare('INSERT INTO applied_migrations VALUES(?)').run(name);sqlite.exec('COMMIT');}
 catch(error){sqlite.exec('ROLLBACK');throw error;}
}
const DB = {
  prepare(query) {
    const statement = sqlite.prepare(query);
    function bind(...params) {
      return {
        bind,
        async all(){return {results:statement.all(...params)};},
        async first() { return statement.get(...params) ?? null; },
        async run() { return { meta: statement.run(...params) }; },
      };
    }
    return bind();
  },
};

const server = createServer({ headersTimeout: 10000, requestTimeout: 20000 }, async (request, reply) => {
  try {
    const url = new URL(request.url, publicUrl);
    if (!request.url.startsWith('/') || url.origin !== publicUrl.origin) {
      reply.writeHead(400).end();
      return;
    }
    if (!['GET', 'HEAD', 'POST'].includes(request.method)) {
      reply.writeHead(405, { allow: 'GET, HEAD, POST' }).end();
      return;
    }
    const input = { method: request.method, headers: request.headers };
    if (request.method === 'POST') {
      input.body = Readable.toWeb(request);
      input.duplex = 'half';
    }
    const response = await game.fetch(new Request(url, input), { DB }, {
      waitUntil: operation => void operation.catch(error => console.error(error.message)),
    });
    reply.writeHead(response.status, Object.fromEntries(response.headers));
    if (response.body) await pipeline(Readable.fromWeb(response.body), reply);
    else reply.end();
  } catch (error) {
    if (reply.destroyed) return;
    console.error(error.message);
    if (reply.headersSent) reply.destroy();
    else reply.writeHead(500).end();
  }
});
server.listen(port, host, () => console.log(`Chrono Gambit listening on ${host}:${server.address().port}`));
for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => server.close(() => sqlite.close()));
