// D4C duel, separate from the existing rated and Rift engines.
import {newPosition, legal, apply, attacked, squareName, positionKey} from './d4c-chess.mjs';
const other=s=>s==='w'?'b':'w';
const worlds=['Базовый мир','Параллельный мир'];
const value={P:1,N:3,B:3,R:5,Q:9,K:0};
const validSq=i=>Number.isInteger(i)&&i>=0&&i<64;
const pos=(x,y)=>x>=0&&x<8&&y>=0&&y<8?y*8+x:-1;
const axes=[[1,0],[0,1],[1,1],[1,-1]];
const king=(p,s)=>p.board.findIndex(x=>x?.side===s&&x.kind==='K');
export const inCheck=(p,s)=>king(p,s)<0||attacked(p.board,king(p,s),other(s),p);
const setTurn=(p,turn)=>({...p,turn});
function startWorld(i){const p=newPosition();return {...p,board:p.board.map(x=>x?{...x,origin:x.id,id:x.id+64*i}:null)};}
export function newDuel(owner='w'){
 if(!['w','b'].includes(owner))throw Error('Invalid D4C side');
 const s={format:1,owner,turn:'w',reply:null,worlds:[startWorld(0),startWorld(1)],rounds:0,log:[],result:null,repetitions:{}};
 // White's opening world is the base when D4C belongs to Black.
 if(owner==='b')s.reply=0;
 s.repetitions[stateKey(s)]=1;return s;
}
function stateKey(s){return JSON.stringify([s.owner,s.turn,s.reply,s.rounds%6,s.worlds.map(p=>p&&[positionKey(p,legal(p)),p.board.map(x=>x&&x.origin)])]);}
export function sandwiched(p,i){if(!validSq(i))return false;const x=i%8,y=i>>3;return axes.some(([dx,dy])=>p.board[pos(x-dx,y-dy)]&&p.board[pos(x+dx,y+dy)]);}
function adjacentAlly(p,i,side){const x=i%8,y=i>>3;return axes.some(([dx,dy])=>[1,-1].some(k=>p.board[pos(x+dx*k,y+dy*k)]?.side===side));}
function matching(a,b){return !!b&&a.side===b.side&&a.origin===b.origin;}
function openWorlds(s){return [0,1].filter(i=>s.worlds[i]);}
function allowedBoards(s){const open=openWorlds(s);const checked=open.filter(i=>inCheck(s.worlds[i],s.turn));if(s.reply!==null&&s.worlds[s.reply])return checked.some(i=>i!==s.reply)?[]:[s.reply];return checked.length?checked:open;}
export function nextRound(s){return s.rounds+1;}
export function powerReady(s,type){return s.turn===s.owner&&openWorlds(s).length===2&&nextRound(s)%(type==='shift'?2:3)===0;}
function candidate(s,a,knownMove){
 const i=a.world,j=1-i,p=s.worlds[i];if(!p)return null;
 const out=s.worlds.map(w=>w?{...w,board:w.board.slice(),ep:undefined}:null);
 if(a.type==='move'){
  const move=knownMove||legal(p,a.from).find(m=>m.to===a.to&&(m.promotion||null)===(a.promotion||null));if(!move)return null;
  out[i]=apply(p,move).position;
 }else{
  const piece=p.board[a.from],target=s.worlds[j]?.board[a.from];if(!piece||piece.kind==='K'||!s.worlds[j])return null;
  if(a.type==='shift'){if(!powerReady(s,'shift')||piece.side!==s.owner||!sandwiched(p,a.from)||target)return null;}
  else if(a.type==='pull'){if(!powerReady(s,'pull')||piece.side===s.owner||!adjacentAlly(p,a.from,s.owner)||target&&!matching(piece,target))return null;}
  else return null;
  out[i].board[a.from]=null;out[j].board[a.from]=target?null:{...piece,moved:true};
  out[i].halfmove=0;out[j].halfmove=0;
 }
 // An ability may not expose either of the acting player's kings. The reply
 // always occurs on the selected world, so no remote check may be created.
 if(out.some(w=>w&&inCheck(w,s.turn)))return null;
 if(out[j]&&inCheck(out[j],other(s.turn)))return null;
 return out.map(w=>w&&setTurn(w,other(s.turn)));
}
export function actions(s){
 if(s.result)return [];
 const all=[];for(const i of allowedBoards(s)){
  const p=s.worlds[i];for(const m of legal(p)){const a={type:'move',world:i,from:m.from,to:m.to,...(m.promotion?{promotion:m.promotion}:{})};if(candidate(s,a,m))all.push(a);}
  for(const type of ['shift','pull'])if(powerReady(s,type))for(let from=0;from<64;from++){
   const a={type,world:i,from};if(candidate(s,a))all.push(a);
  }
 }return all;
}
const same=(a,b)=>a.type===b.type&&a.world===b.world&&a.from===b.from&&(a.to??null)===(b.to??null)&&(a.promotion??null)===(b.promotion??null);
function notation(s,a,out){const p=s.worlds[a.world],piece=p.board[a.from],f=squareName(a.from);if(a.type==='move'){const cap=p.board[a.to]||piece.kind==='P'&&p.ep===a.to&&a.from%8!==a.to%8;return `${piece.kind==='P'?'':piece.kind}${f}${cap?'x':'–'}${squareName(a.to)}${a.promotion?'='+a.promotion:''}${inCheck(out[a.world],other(s.turn))?'+':''}`;}return `Dojyaaan~ ${a.type==='shift'?'Переход':s.worlds[1-a.world].board[a.from]?'Аннигиляция':'Притяжение'} ${f} → ${worlds[1-a.world]}`;}
function settle(s){
 // Only the next side can be mated. A lost D4C world is removed, with its
 // surviving counterpart continuing. The normal opponent has one life.
 let closed=[];for(const i of openWorlds(s)){
  const p=s.worlds[i];if(legal(p).length)continue;
  const check=inCheck(p,s.turn);
  // In an active world D4C powers are legitimate possible escapes.
  const hasEscape=s.turn===s.owner&&actions({...s,reply:i}).some(a=>a.world===i);
  if(hasEscape)continue;
  if(check&&s.turn!==s.owner)return {...s,result:{winner:s.owner,reason:'mate',world:i},closed};
  s.worlds[i]=null;closed.push({world:i,reason:check?'body':'stalemate'});
  if(s.reply===i)s.reply=null;
  if(!openWorlds(s).length)return {...s,result:{winner:check?other(s.turn):null,reason:check?'mate':'stalemate',world:i},closed};
 }
 const open=openWorlds(s);
 if(open.length===1){const p=s.worlds[open[0]];if(p.halfmove>=100||p.board.every(x=>!x||x.kind==='K'))return {...s,result:{winner:null,reason:'draw'},closed};}
 if(!actions(s).length)return {...s,result:{winner:open.some(i=>inCheck(s.worlds[i],s.turn))?other(s.turn):null,reason:'no-legal-action'},closed};
 const k=stateKey(s),count=(s.repetitions[k]||0)+1;s.repetitions={...s.repetitions,[k]:count};
 return {...s,closed,...(count>=3||s.log.length>=800?{result:{winner:null,reason:count>=3?'repetition':'limit'}}:{})};
}
export function playDuel(s,input){
 if(!input||s.result||!validSq(input.from)||!Number.isInteger(input.world)||!['move','shift','pull'].includes(input.type))return null;
 const a=actions(s).find(x=>same(x,input));if(!a)return null;
 const out=candidate(s,a);const entry={...a,side:s.turn,text:notation(s,a,out)};
 const next={...s,worlds:out,turn:other(s.turn),rounds:s.rounds+(s.turn===s.owner?1:0),reply:s.turn===s.owner?a.world:null,log:[...s.log,entry],closed:[]};
 return settle(next);
}
export function replayDuel(owner,history){if(!Array.isArray(history)||history.length>800)throw Error('Invalid D4C history');let s=newDuel(owner);for(const a of history){s=playDuel(s,a);if(!s)throw Error('Illegal saved D4C action');}return s;}
function evaluate(s,side){if(s.result)return s.result.winner===side?10000:s.result.winner?-10000:0;let score=0;for(const p of s.worlds){if(!p)continue;for(let i=0;i<64;i++){const x=p.board[i];if(!x)continue;const center=7-Math.abs(3.5-i%8)-Math.abs(3.5-(i>>3));score+=(x.side===side?1:-1)*(value[x.kind]*100+(x.kind!=='K'?center*2:0));}score+=(inCheck(p,other(side))?22:0)-(inCheck(p,side)?22:0);}return score;}
export function botAction(s){const side=s.turn,available=actions(s);let best=null,bestScore=-Infinity;for(const a of available){const out=candidate(s,a);if(!out)continue;const next={...s,worlds:out,turn:other(side)};let v=evaluate(next,side)+(a.type==='move'?0:4);const p=out[a.world];if(inCheck(p,other(side))&&!legal(p).length)v+=5000;if(v>bestScore){best=a;bestScore=v;}}return best;}

// Independent lessons; no ranked or profile state is touched.
export function trainingDuel(type){
 const s=newDuel('w');const piece=(side,kind,origin,world)=>({side,kind,origin,id:origin+world*64,moved:true});
 s.worlds=[0,1].map(i=>({board:Array(64).fill(null),turn:'w',halfmove:0}));
 for(let i=0;i<2;i++){s.worlds[i].board[0]=piece('w','K',4,i);s.worlds[i].board[63]=piece('b','K',60,i);}
 const a=s.worlds[0].board,b=s.worlds[1].board;
 if(type==='shift'){s.rounds=1;a[27]=piece('w','N',1,0);a[26]=piece('w','P',10,0);a[28]=piece('w','P',12,0);b[18]=piece('w','N',1,1);b[49]=piece('b','P',49,1);a[49]=piece('b','P',49,0);}
 else if(type==='pull'){s.rounds=2;a[27]=piece('b','R',56,0);b[27]=piece('b','R',56,1);a[28]=piece('w','N',1,0);a[9]=piece('w','P',9,0);b[9]=piece('w','P',9,1);}
 else throw Error('Unknown lesson');s.repetitions={[stateKey(s)]:1};return s;
}
