import {words,groups} from '../words.js'
import {coverage} from '../coverage.js'
import {norm,shuffle} from '../lingua.js'
import {usage} from './usage.js'
import {plans} from './curriculum.js'
// 330 production priorities for this course. The examination does not name a fixed active subset.
const one=`
der Bahnhof;ankommen;abfahren;einsteigen;aussteigen;hier
kommen;aus;Sie;mein;bei;die Arbeit
danke;möchten;gern;das Brot;mit;die Milch
kosten;das Obst;der Apfel;einkaufen;nein;die Kasse
haben;wohnen;wie;in;die Straße;das Haus
der Schlüssel;oben;unten;öffnen;schließen;die Dusche
anmachen;neu;das Licht;schwer;fertig;auf
auch;unser;wir;zu;dein;entschuldigen
die Bank;das Geld;ausfüllen;ja;wie viel;die Unterschrift
schreiben;der Brief;der Gruß;die Post;der Buchstabe;liebe
hören;telefonieren;buchstabieren;das Handy;das Problem;der Moment
der Bus;stehen;dort;dann;der Eingang;die Entschuldigung
der Arzt;gehen;jetzt;die Uhr;um;warten
müssen;nicht;gut;der Tee;trinken;sollen
essen;das Essen;bringen;das Restaurant;mögen;der Tisch
gefallen;lieber;der Preis;teuer;billig;sehr
aber;fragen;sagen;warum;was;schon
morgen;leider;wann;die Zeit;die Stunde;viel
sich anmelden;bedeuten;das Beispiel;das Wort;der Satz;richtig
lesen;das Buch;der Vater;die Tochter;der Lehrer;alt
spielen;man;immer;nie;das Fahrrad;der Garten
es;das Hobby;schwimmen;laufen;oft;die Freizeit
und;wollen;machen;der Freund;sich freuen;sich treffen
sehen;sitzen;das Bild;der Eintritt;die Zeitung;das Lied
wer;wissen;der Mann;nichts;die Hilfe;das Foto
reisen;das Land;fliegen;der Flughafen;der Ausflug;der Abflug
wo;zahlen;schlafen;das Bett;das Doppelzimmer;die Toilette
die Schwester;der Sohn;beide;die Großeltern;die Geschwister;heiraten
können;woher;das Studium;geboren;werden;der Job
schön;bald;tschüss;herzlich;die Information;die Leute
`.trim().split('\n').map(r=>r.split(';'))
const important=plans.map((t,i)=>[...t.anchors,...one[i]])
const priority=new Set(important.flat())
export const core=words.map((w,i)=>({...w,id:'w'+i,sort:i,active:priority.has(w.de),type:'word'}))
export const blocks=groups.map((g,i)=>g.items.map(([de,zh],j)=>({de,zh,note:g.hint,page:g.page,id:'t'+i+'-'+j,type:'topic',topic:i,sort:j})))
export const goals=coverage.map((z,i)=>({...z,id:'s'+i,sort:i,type:'goal'}))
export const all=[...core,...blocks.flat(),...goals]
export const index=Object.fromEntries(all.map(w=>[w.id,w]))
export const activeList=important.map(row=>row.map(s=>core.find(w=>w.de===s)))
export const deck=day=>[...activeList[day-1],...core.filter(w=>w.day===day&&!w.active)]
export const timeNames=['刚遇见','已看过','匹配过','隔日正确','多次正确']
export const way={ear:'听词',meaning:'认读',active:'写词',sentence:'听例句',blank:'补全句子'}
export const kind=card=>card.type==='goal'?card.name:card.type==='topic'?groups[card.topic].zh:card.active?'优先会说写':'先听读'
export const dueWords=(p,now=Date.now())=>Object.entries(p.vocab).filter(([k,r])=>index[k]&&r.due<=now).sort(([,a],[,b])=>a.level-b.level||a.due-b.due).map(([k])=>index[k])
export function trace(cards,p){
 return {n:cards.length,seen:cards.filter(w=>p.vocab[w.id]).length,heard:cards.filter(w=>p.vocab[w.id]?.ear).length,independent:cards.filter(w=>p.vocab[w.id]?.level>=2).length,
 applied:cards.filter(w=>p.vocab[w.id]?.applied).length,written:cards.filter(w=>p.vocab[w.id]?.active||p.vocab[w.id]?.wrote).length,stable:cards.filter(w=>p.vocab[w.id]?.level>=3).length}
}
const time=3600000
export function record(w,p,mode,out,now=Date.now()){
 const r=p.vocab[w.id]??={seen:0,level:0,interval:0}
 r.seen++;r.mode=mode;r.out=out;r.last=now
 const right=out==='right', familiar=out==='known'
 if(w.type==='word'){
  // Promote across different words. Picking the same answer over and over
  // must not turn recognition into evidence of production.
  const row=p.wordRun??={ids:[]}
  if(right||familiar)row.ids=[...row.ids.filter(id=>id!==w.id),w.id].slice(-3)
  else row.ids=[]
 }
 const oldEnough=!r.clean||now-r.clean>=20*time
 if(right){
  if(mode==='ear'||mode==='sentence')r.ear=(r.ear||0)+1
  if(mode==='active'){r.active=(r.active||0)+1;r.wrote=true}
  if(mode==='blank')r.applied=(r.applied||0)+1
  if(mode==='meaning')r.read=(r.read||0)+1
  if(oldEnough){
   const canAdvance=!w.active||!!r.active
   r.level=Math.min(4,canAdvance&&r.clean?r.level+1:Math.max(2,r.level))
   r.interval=canAdvance&&r.clean?Math.min(3,r.interval+1):r.interval
   r.clean=now;r.due=now+[1,3,7,14][r.interval]*24*time
  }else if(r.due<=now)r.due=now+6*time
 }else if(familiar){
  r.level=Math.max(1,r.level)
  r.due=now+48*time
 }else{
  r.clean=0;r.level=1;r.active=0;r.interval=0;r.due=now+6*time
 }
 return r
}
const canon=s=>s.split(/[（(]/)[0].replace(/[^\p{L}\d:]/gu,'')
const terms=s=>new Set(s.split(/[,，、；。／…/（(]/).map(canon).filter(Boolean))
function distinguish(a,b){
 if(a.de===b.de||norm(a.de)===norm(b.de)||a.zh===b.zh)return false
 const x=terms(a.zh),y=terms(b.zh)
 return ![...x].some(k=>y.has(k))
}
function itemTest(a,b,example){
 const x=example?a.translation:a.zh,y=example?b.translation:b.zh
 return Boolean(y)&&x!==y&&canon(x)!==canon(y)&&distinguish(a,b)
}
export function quiz(card,options,p,mute=false,seed=0){
 const r=p.vocab[card.id]
 const label=options||'mix'
 const goal=card.type==='goal',has=!!card.example
 const testNow=p.pace==='rush'||(p.pace!=='guide'&&((p.wordRun?.ids.length||0)>=2||(!p.wordRun&&(p.by?.P||0)>=3)))
 const readyToProduce=!!r&&['right','known'].includes(r.out)||testNow
 let mode=label==='write'?'active':label==='read'?'meaning':label==='hear'?'ear':label==='sentence'&&has?'sentence':goal?'ear':card.active&&readyToProduce&&(!r||r.out==='known'||!r.active||r.mode!=='active')?'active':
    has&&r&&r.seen%2?'sentence':'ear'
 if(card.active&&(label==='blank'||label==='mix'&&r?.out==='right'&&r.active&&r.mode==='active'&&r.due<=Date.now())){
  return {mode:'blank',isChoice:false,sound:false,use:usage[card.de]}
 }
 if(mute&&['sentence','ear'].includes(mode))mode='meaning'
 const ex=mode==='sentence'
 const isChoice=mode!=='active'
 const pool=card.type==='topic'?blocks[card.topic]:goal?goals.filter(g=>g.category===card.category):core.filter(x=>x.day===card.day)
 let list=[card]
 if(isChoice){
  for(const candidate of shuffle(pool,seed+card.sort*31+(r?.seen||0))) {
   if(list.every(w=>itemTest(w,candidate,ex)))list.push(candidate)
   if(list.length>=3)break
  }
  if(list.length<2)throw Error('Need distinct alternatives for '+card.id)
 }
 return {mode,query:ex?card.example:card.de,choices:shuffle(list,seed*17+13),sound:mode==='ear'||ex,ex,isChoice}
}
export function inSentence(q,line){
 const x=norm(line),u=q.use
 return [u.fill,...u.accept].some(v=>x===norm(v))||x===norm(u.line)
}
export function spelling(card,line){
 if(card.de==='gern'&&norm(line)==='gerne')return true
 if(card.de==='tschüss'&&norm(line)==='tschues')return true
 return norm(card.de)===norm(line)
}
export function starter(w){
 const a=w.de.split(' '),isNoun=/^(der|die|das) /.test(w.de)
 return (isNoun?'___ ':'')+a.slice(isNoun?1:0).map(k=>k[0]+'·'.repeat(Math.max(0,[...k].length-1))).join(' ')
}
