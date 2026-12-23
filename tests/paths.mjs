// Calendar regression with synthetic choices. Does not predict time to learn A1.
import assert from 'node:assert/strict'
import {budget} from '../ride/daily.js'
import {setup,born,prepare,activity,markEvidence,recap,scheduledReview,dateMs,signatureOf} from '../ride/model.js'
import {deck,record,quiz,dueWords,activeList,trace,core,screenWord,scanSet,dailyCards} from '../ride/catalog.js'
import {passenger} from '../ride/extra.js'
import {calls} from '../ride/calls.js'
import {matrix,pickFor} from '../ride/plan.js'
import {ticketRoute} from '../ride/ticket.js'
import {inputTag,cardinal,asTime} from '../ride/numbers.js'
import {scenePairs} from '../ride/matches.js'
import {listening,hearingMiss} from '../ride/listen.js'
import {shelfGeometry} from '../ride/counter.js'
const start=new Date(2026,0,1,14).getTime()
const real=Date.now
function run(minutes,assist=false,mute=false,n=30){
 const p=setup({});p.minutes=minutes
 let g=born({day:1,seed:36}),now=start,rounds=[],events=[],review=0,decisions=0
 Date.now=()=>now
 function learn(day,key,x,source){
  const {t,s}=x
  if(!t)throw Error(day+' '+key)
  if(source==='review'){
   const before=p.skills[day+':'+key]
   assert.notEqual(before.signature,signatureOf(t))
   if(mute)assert(!['listen','arrival'].includes(key))
  }
  const a=assist===true||assist==='sometimes'&&(decisions%4===0)
  const mark=t.kind==='hear'?mute?'quiet':a?'slow':'audio':t.kind==='job'?a?'model':'read':a?'build':'written'
  s.source=source
  markEvidence(p,day,key,t,s,mark,now)
  decisions++
  return {mark}
 }
 for(let i=0;i<n;i++){
  now=start+i*dateMs
  const route=[]
  for(let j=0;j<10;j++){
   const plan=budget(p,g,null,mute,now)
   if(plan.finished)break
   const id=plan.tip.id,[action,a,b]=id.split('-')
   if(route.includes(id))throw Error('Repeated recommendation. '+(i+1)+' '+route+' → '+id)
   route.push(id)
   if(action==='back'||action==='visit'){
    if(a)g=born({day:+a,seed:36+(+a)})
    assert(g.done==='playing')
    do {
     prepare(g,p)
     g.proof.push(learn(g.day,g.state.key,{t:activity(g),s:g.state},'story'))
     g.step++;g.state={}
    }while(g.step<g.steps.length)
    g.done='won'
    p.done[g.day]={at:now,runs:1,proof:g.proof,best:2}
   }else if(action==='check'){
    const rows=scheduledReview(p,mute,now)
    for(const [i,r] of rows.entries()){review++;learn(r.day,r.key,recap(p,r.day,r.key,i),'review')}
   }else if(action==='fresh'||action==='words'||action==='mix'){
    const cards=action==='mix'?dailyCards(p,+a,now):
      (action==='fresh'?deck(+a).filter(w=>!p.vocab[w.id]||p.vocab[w.id].due<=now).sort((x,y)=>Number(!!p.vocab[y.id])-Number(!!p.vocab[x.id])):dueWords(p,now)).slice(0,5)
    assert(cards.length>=1&&cards.length<=5)
    assert.equal(cards.length,new Set(cards.map(z=>z.id)).size)
    for(const w of cards){
     const task=quiz(w,'mix',p,mute,101)
     record(w,p,task.mode,assist===true?'help':'right',now)
    }
   }else if(['follow','transfer','reverse'].includes(action)){
    const d=g.day,k=action==='reverse'?'job':action==='follow'?'reply':'talk'
    learn(d,k,k==='job'&&d===1?{t:passenger(g.seed,0),s:{key:'job',index:0,tries:0,speed:1}}:recap(p,d,k),'optional')
   }else if(action==='call'){
    p.calls??={}
    const c=calls[+a].paths.find(c=>!p.calls[c.id]);p.calls[c.id]={at:now}
   }else if(action==='listen'){
    p.earGym??={history:[],book:{}}
    p.earGym.history.push({at:now,topic:+a})
   }else if(action==='change'){
    p.patterns??={}
    const c=p.patterns[+a]??={turn:0,results:[]}
    c.results.push({at:now});c.turn++
   }else if(action==='part'){
    p.lab??={recent:[],history:{}}
    const row={at:now,unit:+a,part:+b,score:assist===true?0:1,max:1,help:assist===true}
    p.lab.recent.push(row);p.lab.history[a+'-'+b]=row
   }else throw Error(id)
  }
  assert(budget(p,g,null,mute,now).finished)
  assert(route.length<=({5:1,15:3,30:5})[minutes])
  events.push(route)
  rounds.push([g.day,review,Object.keys(p.vocab).length])
 }
 const seen=trace(activeList.flat(),p)
 Date.now=real
 const diary={minutes,assist,mute,story:Object.keys(p.done).length,reviews:review,recap:Object.values(p.skills).filter(x=>x.level>2).length,words:seen.seen,wrote:seen.written,applied:seen.applied,subjects:matrix(p).map(z=>z.count),unseenTypes:11-new Set(Object.values(p.lab?.history||{}).map(z=>z.part)).size}
 if(minutes>5){
  assert.equal(diary.story,30)
  assert.equal(diary.unseenTypes,mute?6:0)
  assert.equal(Object.keys(p.calls).length,6)
  assert(diary.words>=60)
  if(minutes===30)assert.equal(Object.keys(p.patterns).length,30)
  if(assist===true)assert.equal(diary.wrote,0)
 }else{
  assert(diary.story>=15)
  assert(!events.some((v,i)=>v.includes('check')&&events[i-1]?.includes('check')))
 }
 assert(!p.exam)
 return diary
}
try{
 const rows=[]
 for(const minutes of [5,15,30])for(const assist of [false,'sometimes',true])for(const mute of [false,true])
  rows.push(run(minutes,assist,mute))
 console.log('OK',rows.length,'simulated 30-day paths. Every 15/30-minute path including frequent support reaches day 30 and all accessible task types.')
}finally{Date.now=real}

const profile=setup({})
const terms=new Set()
for(let d=1;d<=30;d++)for(const active of [true,false]){
 const group=()=>scanSet(profile,d,active).group
 assert.equal(scanSet(profile,d,active).n,active?11:deck(d).length-11)
 while(group().length){
  const list=group()
  assert(list.length<=5)
  for(const w of list){
   assert(!terms.has(w.id))
   terms.add(w.id)
   assert(screenWord(profile,w,false,start))
   assert(!screenWord(profile,w,true,start+3000))
   if(terms.size===10)assert.deepEqual(trace(core,profile),{n:685,seen:10,heard:0,independent:0,applied:0,written:0,stable:0})
  }
 }
}
assert.equal(terms.size,685)
assert.equal(dueWords(profile,start+2*dateMs-1).length,0)
const samples=dueWords(profile,start+2*dateMs)
assert.equal(samples.length,1)
assert.equal(trace(core,profile).written,0)
assert.equal(trace(core,profile).independent,0)
record(samples[0],profile,'active','right',start+2*dateMs)
assert.equal(dueWords(profile,start+2*dateMs+60000).length,0)
assert(dueWords(profile,start+3*dateMs).some(w=>w!==samples[0]))
const pending=setup({})
const w=activeList[0][0]
screenWord(pending,w,true,start)
assert.equal(dueWords(pending,start+21600000-1).length,0)
assert.equal(dueWords(pending,start+21600000)[0],w)
const dayTwo=dailyCards(pending,2,start+dateMs)
assert(dayTwo.includes(w))
assert.equal(dayTwo.length,5)
assert.equal(dayTwo.filter(x=>!pending.vocab[x.id]).length,4)
console.log('OK 685 quick checks, no independent credit, 6h/48h spacing and one familiar-word sample.')

const p=setup({})
let g=born({day:1,seed:36})
prepare(g,p)
const r=markEvidence(p,1,'arrival',activity(g),g.state,'audio',start)
const levels=structuredClone(p.by),former=structuredClone(r.successes)
p.done[1]={at:start}
g.done='won'
const task=recap(p,1,'arrival')
markEvidence(p,1,'arrival',task.t,{...task.s,source:'review'},'pass',start+dateMs)
assert.deepEqual(r.successes,former)
assert.deepEqual(p.by,levels)
assert.equal(r.fails,0)
assert.equal(r.level,2)
assert.equal(pickFor(p,g,null,false,start+2*dateMs).id,'visit-2')
console.log('OK deferring a drill keeps prior evidence, pace and the way to a new scene.')

const from='Frankfurt'
assert.deepEqual(ticketRoute(),{from,to:'…',direction:''})
assert.deepEqual(ticketRoute('Nach MAINZ, bitte!'),{from,to:'Mainz',direction:'nach'})
assert.deepEqual(ticketRoute('Eine Fahrkarte von Hanau'),{from:'Hanau',to:'…',direction:'von'})
assert.deepEqual(ticketRoute('Von Mainz nach Wiesbaden, bitte.'),{from:'Mainz',to:'Wiesbaden',direction:'nach'})
assert.deepEqual(ticketRoute('aus Wiesbaden'),{from:'Wiesbaden',to:'…',direction:'aus'})
assert.deepEqual(ticketRoute('Nach <b>Test</b>'),{from,to:'…',direction:'nach'})
for(const z of ['Nicht nach Mainz!','Nach Hanau oder nach Mainz?','nach Hanau nach Mainz','von Mainz aus Frankfurt'])
 assert.deepEqual(ticketRoute(z),{from:'…',to:'…',direction:''})
console.log('OK previews of known cities, direction, corrections and conflicting routes.')

for(const day of [16,21]){
 for(let index=0;index<4;index++){
  const t=listening(day,index),answer=t.answer.split('+').sort()
  const slots=new Set()
  for(let seed=0;seed<101;seed++){
   const x=scenePairs(day,t,seed)
   assert.equal(new Set(x.map(z=>z.join('+'))).size,4)
   const targets=x.map((z,i)=>answer.every(s=>z.includes(s))?i:-1).filter(i=>i!==-1)
   assert.equal(targets.length,1)
   for(const word of answer)assert.equal(x.filter(z=>z.includes(word)).length,2)
   slots.add(targets[0])
   const close=x.filter(z=>answer.filter(s=>z.includes(s)).length===1)
   const tips=close.map(z=>hearingMiss(t,z.join('+')).tag).sort()
   assert.deepEqual(tips,day===21?['大小','毛色'].sort():['颜色','尺码'].sort())
  }
  assert.equal(slots.size,4)
 }
}
for(const [width,height,zone] of [[320,234,1],[390,355,1],[706,525,.42],[845,525,.42],[1280,699,.57]]){
 for(const day of [2,3,6,12,14,15,16,21,26]){
  const t=listening(day,1)
  const count=scenePairs(day,t,36).length||t.pool.length||6
  const all=shelfGeometry(width,height,zone,count,day)
  assert.equal(all.length,count)
  for(const x of all){
   assert(x.x>=0&&x.y>=69&&x.w>=44&&x.h>=44&&x.x+x.w<=width*zone)
   assert(!all.some(a=>a!==x&&Math.abs(a.x-x.x)<x.w&&Math.abs(a.y-x.y)<x.h))
  }
 }
}
console.log('OK 808 combined choices, distinct cues and reachable counter positions.')

const times={'9:30':'halb zehn','0930':'halb zehn','13:00':'dreizehn Uhr','01:00':'ein Uhr','00:05':'fünf nach zwölf','23:50':'zehn vor zwölf','08:45':'Viertel vor neun','1100':'elf Uhr','11:15':'Viertel nach elf','12:20':'zwanzig nach zwölf','15:30':'halb vier','16:40':'zwanzig vor fünf'}
for(const [raw,phrase] of Object.entries(times))assert.equal(asTime(raw).spoken,phrase)
for(const raw of ['24:00','7:60','2:3','9','9::2','-100'])assert.equal(asTime(raw),null)
for(const [value,name] of [[0,'null'],[16,'sechzehn'],[17,'siebzehn'],[38,'achtunddreißig'],[80,'achtzig'],[101,'hunderteins'],[214,'zweihundertvierzehn'],[567,'fünfhundertsiebenundsechzig'],[930,'neunhundertdreißig']])assert.equal(cardinal(value),name)
assert.equal(inputTag({format:'digits',day:10},'00218').line,'null null zwei eins acht')
assert.equal(inputTag({format:'digits',day:5},'750').line,'siebenhundertfünfzig Euro')
assert.equal(hearingMiss(listening(10,0),'10504').tag,'邮编顺序')
assert.equal(hearingMiss(listening(8,0),'16:30').tag,'半点')
for(let d=2;d<=30;d++)for(let j=0;j<4;j++){
 const t=listening(d,j)
 if(!['digits','clock'].includes(t.format))continue
 const full=inputTag(t,t.answer)
 assert(full.line&&!full.line.includes('undefined'))
 assert.deepEqual(full,inputTag({...t,answer:'unrelated'},t.answer))
 assert.equal(inputTag(t).line,'')
}
console.log('OK time and number echoes, leading zeros and partial input.')
