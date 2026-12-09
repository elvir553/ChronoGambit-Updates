// Stand battle is deliberately independent of the Arena, ratings and profile.
import {newPosition,legal,apply,attacked,squareName,squareIndex} from './d4c-chess.mjs';
export const STANDS={ger:['GOLD EXPERIENCE REQUIEM','Джорно','#edc66e',[['zero','Возвращение к нулю',1],['life','Дарование жизни',2]]],heaven:['MADE IN HEAVEN','Пуччи','#e0e5f1',[['boost','Ускорение',1],['reset','Перезапуск Вселенной',3]]],kira:['KILLER QUEEN','Кира','#efa7d6',[['mine','Первая бомба',1],['bites','Bites the Dust',2]]],d4c:['D4C','Валентайн','#cba4ff',[['phase','Измерение',1],['pull','Губка Менгера',2]]],platinum:['STAR PLATINUM: THE WORLD','Джотаро','#a6afff',[['stop','Остановка времени',2],['ora','ORA ORA Блок',1]]],crimson:['KING CRIMSON','Дьяволо','#ff8294',[['epitaph','Эпитафия',1],['erase','Вырезание времени',2]]],tusk:['TUSK ACT 4','Джонни','#efa4d9',[['spin','Золотое вращение',2]]],moon:['C-MOON','Пуччи','#96e0aa',[['gravity','Смена гравитации',1]]],diamond:['CRAZY DIAMOND','Джоске','#a1e4ee',[['restore','Восстановление',1],['stone','Йо, Анджело!',2]]]};
const other=s=>s==='w'?'b':'w', valid=i=>Number.isInteger(i)&&i>=0&&i<64, clone=structuredClone, value={P:1,N:3,B:3,R:5,Q:9,K:0};
const sideName=s=>s==='w'?'Белые':'Чёрные';
const dirs={left:[-1,0],right:[1,0],up:[0,1],down:[0,-1]};
const sq=(x,y)=>x>=0&&x<8&&y>=0&&y<8?y*8+x:-1;
const adjacent=(a,b)=>Math.max(Math.abs(a%8-b%8),Math.abs((a>>3)-(b>>3)))===1;
const orth=(a,b)=>Math.abs(a%8-b%8)+Math.abs((a>>3)-(b>>3))===1;
const king=(p,s)=>p.board.findIndex(x=>x?.side===s&&x.kind==='K');
const boardKey=p=>JSON.stringify([p.turn,p.ep,p.board.map(x=>x&&[x.id,x.kind,x.side,!!x.moved]),p.arena?.walls]);
export const actor=s=>s.planRequest||s.pos.turn;
export const energy=(s,side)=>3+Object.keys(s.earned[side]).length-s.spent[side];
export const inCheck=(p,s)=>king(p,s)<0||attacked(p.board,king(p,s),other(s),p);
export function newBattle(w='ger',b='platinum'){
 if(!STANDS[w]||!STANDS[b])throw Error('Неизвестный стенд');
 return {format:1,stands:{w,b},pos:newPosition(),spent:{w:0,b:0},earned:{w:{},b:{}},mines:[],walls:[],phased:[],archive:[],lastKnight:{w:false,b:false},records:{},history:[],log:[],used:false,bonus:null,planRequest:null,epitaph:null,plans:{},nextId:64,result:null,reps:{}};
}
function refresh(s){s.pos={...s.pos,arena:{walls:s.walls.map(x=>x.at)},shield:s.phased.length?{ids:s.phased.map(x=>x.id)}:undefined};return s;}
function safe(s,side){refresh(s);return !inCheck(s.pos,side);}
function snapshot(s){return {pos:clone(s.pos),walls:clone(s.walls),archive:clone(s.archive),records:clone(s.records),lastKnight:clone(s.lastKnight)};}
function restoreSnapshot(s,p){Object.assign(s,clone(p));refresh(s);}
function reward(s,side,p,at){if(!p||p.kind==='K')return; if(!s.archive.some(x=>x.piece.id===p.id))s.archive.push({piece:{...p},at,by:side});if(p.kind!=='P')s.earned[side][p.id]=true;}
function track(s,old){for(const [i,p] of s.pos.board.entries()){if(!p)continue;const from=old.findIndex(x=>x?.id===p.id);if(from>=0&&from!==i)s.records[p.id]=from;}}
function pass(s,side){s.pos.turn=other(side);s.pos.ep=undefined;s.pos.halfmove=0;}
function note(s,side,text){s.log.push({side,text});}
function finish(s,side){delete s.plans[side];s.phased=s.phased.filter(x=>x.owner===side);s.used=false;s.bonus=null; if(s.epitaph===other(side)){s.planRequest=side;s.epitaph=null;}refresh(s);}
function normal(s){const side=s.pos.turn,p=refresh(s).pos,enemy=other(side);return legal(p).filter(m=>{
 const x=p.board[m.from];if(s.bonus?.id!=null&&s.bonus.id!==x.id)return false;
 if(s.stands[enemy]==='moon'&&x.kind!=='N'&&orth(m.to,king(p,enemy)))return false;
 if(x.kind==='N'&&s.walls.some(w=>w.type==='stone'&&w.at!==m.from&&w.at!==m.to&&w.at%8>=Math.min(m.from%8,m.to%8)&&w.at%8<=Math.max(m.from%8,m.to%8)&&(w.at>>3)>=Math.min(m.from>>3,m.to>>3)&&(w.at>>3)<=Math.max(m.from>>3,m.to>>3)))return false;
 return true;
 });}
const sameMove=(m,a)=>m.from===a.from&&m.to===a.to&&(m.promotion||null)===(a.promotion||null);
function makeMove(s,a,stone=false,forced=false){const side=s.pos.turn,enemy=other(side),m=normal(s).find(x=>sameMove(x,a));if(!m)return false;const before=snapshot(s),old=s.pos.board.slice(),src=old[m.from],victim=old[m.capture??m.to],r=apply(s.pos,m);s.pos=r.position;let capture=r.captured;
 if(stone){if(!capture||m.capture!=null||m.promotion||src.kind==='K')return false;s.pos.board[m.from]={...src,moved:true};s.pos.board[m.to]=null;s.walls.push({at:m.to,type:'stone'});}
 const mine=s.mines.findIndex(x=>x.owner===enemy&&x.at===m.to);if(mine>=0){s.mines.splice(mine,1);if(src.kind!=='K'&&!stone&&!s.phased.some(x=>x.id===src.id)){const removed=s.pos.board[m.to],ordinary=s.pos.board.slice();s.pos.board[m.to]=null;if(capture)s.pos.board[m.capture??m.to]=capture;if(safe(s,side)){capture=null;reward(s,enemy,removed,m.to);}else{s.pos.board=ordinary;}}note(s,enemy,'Killer Queen: скрытая клетка раскрыта — '+squareName(m.to));}
 if(!safe(s,side))return false;
 if(capture)reward(s,side,capture,m.capture??m.to);
 delete s.plans[side];track(s,old);s.lastKnight[side]=src.kind==='N';s.history.push({side,before,after:snapshot(s),from:m.from,to:m.to,mover:src.id,capture:capture?.id??null});
 note(s,side,`${src.kind==='P'?'':src.kind}${squareName(m.from)}${capture?'x':'–'}${squareName(m.to)}${m.promotion?'='+m.promotion:''}${stone?' · YO, ANGELO!':''}${inCheck(s.pos,enemy)?'+':''}`);
 if(s.bonus?.mode==='armed'&&!forced&&!inCheck(s.pos,enemy)){
  const id=s.bonus.same?src.id:null;s.bonus={mode:'second',id};s.pos.turn=side;s.pos.ep=undefined;if(normal(s).length){refresh(s);return true;}s.pos.turn=enemy;
 }
 finish(s,side);return true;
}
function canPay(s,t){const side=s.pos.turn;return STANDS[s.stands[side]][3].some(x=>x[0]===t&&energy(s,side)>=x[2]);}
function pay(s,t){s.spent[s.pos.turn]+=STANDS[s.stands[s.pos.turn]][3].find(x=>x[0]===t)[2];}
function material(s,side){return s.pos.board.reduce((n,x)=>n+(x?(x.side===side?1:-1)*value[x.kind]:0),0);}
function tilt(s,dir){const horizontal=dir==='left'||dir==='right',reverse=dir==='right'||dir==='up',old=s.pos.board.slice(),out=Array(64).fill(null),walls=new Set(s.walls.map(x=>x.at));for(let lane=0;lane<8;lane++){let cells=Array.from({length:8},(_,j)=>horizontal?sq(reverse?7-j:j,lane):sq(lane,reverse?7-j:j)),dest=[];for(const at of cells){if(walls.has(at)){dest=[];continue;}dest.push(at);if(old[at]){const to=dest.shift(),p=old[at];out[to]={...p,...(to!==at?{moved:true}:{}),...(p.kind==='P'&&(to>>3)===(p.side==='w'?7:0)?{kind:'Q'}:{})};}}}s.pos.board=out;track(s,old);s.pos.ep=undefined;}
function firstEnemy(s,from,dx,dy){const side=s.pos.turn;for(let j=1;j<8;j++){const at=sq(from%8+dx*j,(from>>3)+dy*j);if(at<0)break;const p=s.pos.board[at];if(p?.side===other(side))return at;}return -1;}
function raw(state,a){if(!a||typeof a.type!=='string')return null;const {history,log,reps,...rest}=state,s={...clone(rest),history:history.slice(),log:log.slice(),reps:{...reps}},side=s.pos.turn,enemy=other(side),t=a.type,p=s.pos,b=p.board; if(s.result)return null;
 if(s.planRequest){if(t!=='plan'||!valid(a.from)||!valid(a.to)||a.from===a.to||b[a.from]?.side!==s.planRequest)return null;const who=s.planRequest;s.plans[who]={id:b[a.from].id,to:a.to,promotion:a.promotion||'Q'};s.planRequest=null;note(s,who,'EPITAPH: намерение записано');return s;}
 if(t==='move')return makeMove(s,a)?s:null;
 if(!canPay(s,t)||s.used||s.bonus)return null;
 const before=snapshot(s),last=s.history.at(-1),at=a.at;
 if(t==='boost'||t==='stop'){if(inCheck(p,side)||!normal(s).length)return null;pay(s,t);s.bonus={mode:'armed',same:t==='boost'};s.used=true;note(s,side,t==='boost'?'MADE IN HEAVEN: ускорение':'STAR PLATINUM: THE WORLD!');return s;}
 if(t==='mine'||t==='phase'||t==='epitaph'){
  if(inCheck(p,side)||!normal(s).length)return null;
  if(t==='mine'){if(!valid(at)||b[at]||s.walls.some(x=>x.at===at)||s.mines.some(x=>x.at===at&&x.owner===side))return null;s.mines.push({at,owner:side});}
  if(t==='phase'){if(!valid(at)||b[at]?.side!==side||b[at].kind==='K')return null;s.phased.push({owner:side,id:b[at].id});}
  if(t==='epitaph'){if(s.epitaph||s.plans[enemy])return null;s.epitaph=side;}
  pay(s,t);s.used=true;refresh(s);note(s,side,t==='mine'?'KILLER QUEEN: клетка скрыта':t==='phase'?'Dojyaaan~ '+squareName(at):'EPITAPH: запрос намерения');return s;
 }
 if(t==='zero'||t==='ora'||t==='bites'){
  if(!last||last.side!==enemy||t==='ora'&&!last.capture||t==='bites'&&s.history.length<2)return null;
  const n=t==='bites'?2:1,previous=s.history.at(-n).before;restoreSnapshot(s,previous);s.history.splice(-n);s.pos.turn=side;s.pos.ep=undefined;
  if(t==='bites'){const harm=[...state.history].reverse().find(x=>x.side===enemy&&(x.capture!=null||inCheck(x.after.pos,side)));const i=harm?s.pos.board.findIndex(x=>x?.id===harm.mover&&x.side===enemy&&x.kind!=='K'):-1;if(i>=0){reward(s,side,s.pos.board[i],i);s.pos.board[i]=null;}}
  if(!safe(s,side))return null;pay(s,t);s.used=true;note(s,side,t==='zero'?'Kore ga... Requiem... da.':t==='ora'?'ORA ORA ORA!':'BITES THE DUST: два полухода отменены');return s;
 }
 if(t==='erase'){
  const plan=s.plans[enemy];if(!plan||inCheck(p,side))return null;
  const from=b.findIndex(x=>x?.id===plan.id&&x.side===enemy);if(from<0)return null;
  const q={...s,pos:{...p,turn:enemy},bonus:null};const m=normal(q).find(x=>x.from===from&&x.to===plan.to&&(!x.promotion||x.promotion===plan.promotion));if(!m)return null;
  pay(s,t);s.pos.turn=enemy;delete s.plans[enemy];if(!makeMove(s,m,false,true)||s.pos.turn!==side)return null;s.used=true;s.planRequest=null;note(s,side,'KING CRIMSON: время вырезано. Выбери ответ.');return s;
 }
 if(t==='reset'){
  if(normal(s).length&&material(s,side)>-9||!inCheck(p,side)&&material(s,side)>-9)return null;
  const item=s.archive.find(x=>x.piece.id===a.id&&x.piece.side===side);if(a.id!=null&&!item)return null;
  pay(s,t);s.pos=newPosition();s.walls=[];s.mines=[];s.phased=[];s.archive=[];s.records={};s.history=[];s.lastKnight={w:false,b:false};s.plans={};s.epitaph=null;s.planRequest=null;s.bonus=null;s.used=false;s.reps={};
  if(item){if(!valid(at)||s.pos.board[at]||(side==='w'?at>=32:at<32))return null;s.pos.board[at]={...item.piece,id:s.nextId++,moved:true};}refresh(s);if(inCheck(s.pos,'w')||inCheck(s.pos,'b'))return null;note(s,side,'MADE IN HEAVEN! Вселенная перезапущена.');return s;
 }
 if(t==='life'){const item=s.archive.find(x=>x.piece.id===a.id&&x.piece.side===enemy);if(!item||!valid(at)||b[at]||at<8||at>=56||s.walls.some(x=>x.at===at))return null;s.archive=s.archive.filter(x=>x!==item);b[at]={id:s.nextId++,side,kind:'P',moved:true};}
 else if(t==='pull'){if(!valid(at)||b[at]?.side!==enemy||b[at].kind==='K'||s.phased.some(x=>x.id===b[at].id)||!b.some((x,i)=>x?.side===side&&adjacent(i,at)))return null;reward(s,side,b[at],at);b[at]=null;}
 else if(t==='spin'){if(!s.lastKnight[side]||!valid(a.from)||b[a.from]?.side!==side||b[a.from].kind!=='N'||!valid(at)||b[at]?.kind==='K'||![-1,0,1].some(dx=>[-1,0,1].some(dy=>(dx||dy)&&firstEnemy(s,a.from,dx,dy)===at)))return null;reward(s,side,b[at],at);b[at]=null;s.walls.push({at,type:'vortex'});}
 else if(t==='gravity'){if(!dirs[a.dir])return null;tilt(s,a.dir);}
 else if(t==='restore'){
  if(a.revive){if(!last||last.side!==enemy||last.capture==null||last.capture!==a.id)return null;const item=s.archive.find(x=>x.piece.id===a.id&&x.piece.side===side);const attacker=b.findIndex(x=>x?.id===last.mover);if(!item||attacker<0||b[last.from]||s.walls.some(x=>x.at===last.from||x.at===item.at))return null;b[last.from]={...b[attacker],moved:true};b[attacker]=null;if(b[item.at])return null;b[item.at]={...item.piece};s.archive=s.archive.filter(x=>x!==item);}
  else{if(!valid(at)||!b[at])return null;const to=s.records[b[at].id];if(!valid(to)||b[to]||s.walls.some(x=>x.at===to)||b[at].kind==='P'&&(to<8||to>=56))return null;b[to]={...b[at],moved:true};b[at]=null;}
 }
 else if(t==='stone'){pay(s,t);return makeMove(s,a,true)?s:null;}
 else return null;
 if(!safe(s,side))return null;pay(s,t);track(s,before.pos.board);s.lastKnight[side]=false;s.history.push({side,before,after:snapshot(s),from:null,to:valid(at)?at:null,mover:null,capture:null});pass(s,side);finish(s,side);note(s,side,STANDS[s.stands[side]][3].find(x=>x[0]===t)[1]+(valid(at)?' · '+squareName(at):t==='gravity'?' · '+a.dir:''));return s;
}
function candidates(s){if(s.result)return [];const side=s.pos.turn,b=s.pos.board,stand=s.stands[side],out=[];if(s.planRequest){for(let from=0;from<64;from++)if(b[from]?.side===s.planRequest)for(let to=0;to<64;to++)if(from!==to)out.push({type:'plan',from,to});return out;}
 for(const m of normal({...s}))out.push({type:'move',from:m.from,to:m.to,...(m.promotion?{promotion:m.promotion}:{})});if(s.used||s.bonus)return out;
 for(const [t,,cost] of STANDS[stand][3])if(energy(s,side)>=cost){
  if(['boost','stop','zero','ora','bites','epitaph','erase'].includes(t))out.push({type:t});
  else if(t==='gravity')for(const dir of Object.keys(dirs))out.push({type:t,dir});
  else if(t==='stone'){for(const m of out.filter(x=>x.type==='move'&&b[x.to]))out.push({...m,type:t});}
  else if(t==='spin'){if(s.lastKnight[side])for(let from=0;from<64;from++)if(b[from]?.side===side&&b[from].kind==='N')for(const dx of [-1,0,1])for(const dy of [-1,0,1])if(dx||dy){const at=firstEnemy(s,from,dx,dy);if(at>=0)out.push({type:t,from,at});}}
  else if(t==='life'){for(const x of s.archive)if(x.piece.side!==side)for(let at=8;at<56;at++)if(!b[at])out.push({type:t,id:x.piece.id,at});}
  else if(t==='reset'){if(material(s,side)<=-9||!out.some(x=>x.type==='move')&&inCheck(s.pos,side)){out.push({type:t});for(const x of s.archive)if(x.piece.side===side)for(let at=side==='w'?16:32;at<(side==='w'?32:48);at++)out.push({type:t,id:x.piece.id,at});}}
  else {for(let at=0;at<64;at++)if(t==='mine'?!b[at]:t==='phase'?b[at]?.side===side:t==='pull'?b[at]?.side===other(side):!!b[at])out.push({type:t,at});if(t==='restore'&&s.history.at(-1)?.capture!=null)out.push({type:t,revive:true,id:s.history.at(-1).capture});}
 }return out;
}
export function actions(s){const list=candidates(s);return s.planRequest?list:list.filter(a=>raw(s,a));}
export function playBattle(s,a){const next=raw(s,a);if(!next)return null;if(next.planRequest||next.bonus)return next;if(next.used){if(!normal({...next}).length)next.result={winner:inCheck(next.pos,next.pos.turn)?other(next.pos.turn):null,reason:inCheck(next.pos,next.pos.turn)?'Мат':'Пат'};return next;}
 if(next.log.length>=600){next.result={winner:null,reason:'Лимит партии'};return next;}
 const side=next.pos.turn;const standard=normal({...next}).some(m=>raw(next,{type:'move',...m}));if(!standard&&!actions(next).length)next.result={winner:inCheck(next.pos,side)?other(side):null,reason:inCheck(next.pos,side)?'Мат':'Пат'};
 // Energy, terrain, hidden mines and intentions affect repetition.
 if(!next.result){const k=JSON.stringify([boardKey(next.pos),next.stands,next.spent,next.earned,next.mines,next.phased,next.plans,next.lastKnight,next.records]);next.reps[k]=(next.reps[k]||0)+1;if(next.reps[k]>=3||next.pos.halfmove>=100)next.result={winner:null,reason:'Ничья'};}
 return next;
}
export function view(s,side){const {history,reps,...rest}=s;const v=clone(rest);v.mines=v.mines.filter(x=>x.owner===side);v.plans=Object.fromEntries(Object.entries(v.plans).filter(([owner])=>owner===side||v.stands[side]==='crimson'));return v;}
export function notation(a){const t=a.type;if(t==='move'||t==='stone'||t==='plan')return `${squareName(a.from)}${squareName(a.to)}${a.promotion?'='+a.promotion:''}`;if(t==='spin')return `${squareName(a.from)} → ${squareName(a.at)}`;if(t==='restore'&&a.revive)return 'Воскресить последнюю фигуру';return `${a.dir||''}${valid(a.at)?squareName(a.at):''}${a.id!=null?' · #'+a.id:''}`.trim();}
export function ascii(s){return Array.from({length:8},(_,j)=>Array.from({length:8},(_,i)=>{const at=(7-j)*8+i,p=s.pos.board[at];return p?(p.side==='w'?p.kind:p.kind.toLowerCase()):s.walls.some(x=>x.at===at)?'#':'.';}).join(' ')).join('\n');}
export function status(s){return ['w','b'].map(side=>`[${sideName(side)}: ${STANDS[s.stands[side]][0]} | ⚡${energy(s,side)}]`).join(' vs ');}
export function parseMove(text){const m=/^([a-h][1-8])[- ]?([a-h][1-8])([qrbn])?$/i.exec(text.trim());return m?{type:'move',from:squareIndex(m[1].toLowerCase()),to:squareIndex(m[2].toLowerCase()),...(m[3]?{promotion:m[3].toUpperCase()}:{})}:null;}
export function botAction(state){const side=actor(state),s={...state,mines:state.mines.filter(x=>x.owner===side),plans:Object.fromEntries(Object.entries(state.plans).filter(([owner])=>owner===side||state.stands[side]==='crimson'))},stand=s.stands[side],available=actions(s);if(!available.length)return null;if(s.planRequest){const q=clone(s);q.planRequest=null;q.pos.turn=side;const m=normal(q)[0];return m?{type:'plan',from:m.from,to:m.to,promotion:m.promotion}:available[0];}let best=null,score=-Infinity;for(const a of available){const next=raw(s,a);if(!next)continue;let v=material(next,side)*100+(energy(next,side)-energy(next,other(side)))*20;v+=inCheck(next.pos,other(side))?18:0;v+=next.pos.board.reduce((n,x,i)=>n+(x&&x.kind!=='K'?(x.side===side?1:-1)*(7-Math.abs(3.5-i%8)-Math.abs(3.5-(i>>3)))*2:0),0);if(a.type==='boost'||a.type==='stop')v+=35;if(a.type==='epitaph')v+=30;if(a.type==='phase')v+=a.at===next.pos.board.findIndex(x=>x?.side===side&&x.kind==='Q')?24:0;if(a.type==='mine')v+=a.at>=16&&a.at<48?22:0;if(a.type==='erase')v+=25;if(a.type==='reset')v+=material(next,side)*10;if(v>score){best=a;score=v;}}return best;}
