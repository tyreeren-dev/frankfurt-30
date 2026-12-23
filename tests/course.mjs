// Run locally with Node 22+ from this directory or anywhere in the checkout.
// Only synthetic learners are used. There is no network or browser profile.
import assert from 'node:assert/strict'
import {statSync,readFileSync} from 'node:fs'
import {norm} from '../lingua.js'
import {voices} from '../voices.js'
import {words,groups} from '../words.js'
import {coverage} from '../coverage.js'
import {episodes,lines} from '../episodes.js'
import {stationLines} from '../station.js'
import {homeLines} from '../furnishing.js'
import {plans,chapters,readingPath} from '../ride/curriculum.js'
import {lookup} from '../ride/lookup.js'
import {audio as transforms,patterns} from '../ride/patterns.js'
import {setup,born,prepare,order,activity,markEvidence,feedback,judge,choices,matchLine,signatureOf,recap,queue,dateMs,reply} from '../ride/model.js'
import {usage,audio as usageAudio} from '../ride/usage.js'
import {activeList,all,core,goals,quiz,record,trace,inSentence,spelling,dueWords} from '../ride/catalog.js'
import {job,passenger,move,audio as shifts} from '../ride/extra.js'
import {craft} from '../ride/drills.js'
import {follow,audio as responses} from '../ride/exchange.js'
import {signGeometry} from '../ride/boards.js'
import {arrival,listening,hearingMiss,platformTags,directions,waypoints} from '../ride/listen.js'
import {segments,keyParts} from '../ride/speechkit.js'
import {talk} from '../ride/voices.js'
import {alternatives,repair,directionTags,wrongDestination} from '../ride/repair.js'
import {chat,audio as neighborAudio} from '../ride/neighbors.js'
import {jury,audio as peerAudio,unseenJury} from '../ride/jury.js'
import {calls,audio as phoneAudio} from '../ride/calls.js'
import {letters,pairs,audio as sounds} from '../ride/phonics.js'
import {audio as shortAudio,forms,messages,countWords,valid,oral,soundTests,readingTests} from '../ride/bench.js'
import {budget} from '../ride/daily.js'
import {matrix,pickFor,freshPart} from '../ride/plan.js'
import {papers,examLines} from '../exam/papers.js'
import {fromExam,breakdownOf} from '../exam/after.js'
import {estimate,streak,picture} from '../exam/exam.js'

for(let day=2;day<=30;day++){
 const t=talk(day)
 const a=alternatives(day)
 assert(a.length>1,'No alternate wording for day '+day)
 for(const line of a)assert(matchLine(t,line),line)
}
const booth=talk(1),city=booth.pieces[1][0]
for(const term of ['Hallo! Ich hätte gern eine Fahrkarte nach '+city+', bitte.','Ein Ticket von Frankfurt nach '+city+' bitte','Kann ich bitte eine Fahrkarte nach '+city+' bekommen?','Ich möchte gern nach '+city+' fahren.'])assert(matchLine(booth,term),term)
for(const term of ['Ich komme aus '+city,'Nicht nach '+city,'Ich brauche nach '+city,'Ich möchte eine Fahrkarte von '+city,'Ich möchte bitte nicht nach '+city,'Ich fahre nach '+city+' fahren'])assert(!matchLine(booth,term),term)
assert.equal(repair(booth,'Von '+city).tag,'来处与去向')
for(const t of [booth,move(1,0),move(1,1)]){
 const to=t.destination||city
 for(const phrase of ['Ich fahre nach '+to+'.','Ich möchte nach '+to+' fahren.','Ich hätte gern ein Ticket nach '+to+', bitte.','Können Sie mich bitte nach '+to+' bringen?','Nach '+to+'.'])assert(matchLine(t,phrase),phrase)
 for(const phrase of ['Nach Bonn.','Ich komme aus '+to,'Guten Morgen!','Von '+to,'Nicht nach '+to,'Ich fahre nach '+to+' fahren.'])assert(!matchLine(t,phrase),phrase)
 assert(wrongDestination(t,'Einmal nach München, bitte.'))
 assert(!wrongDestination(t,'Guten Tag.'))
 assert.equal(repair(t,'Guten Morgen!').tag,'补上目的地')
 assert.equal(repair(t,'von '+to).tag,'来处与去向')
}
assert(matchLine(move(1,0),'ich fahre nach Koeln'))
assert(!matchLine(move(1,1),'ich fahre nach Koeln'))
for(const v of ['Guten Morgen!','Morgen','Guten Tag!','Gern','',city,'Bitte','Hallo, ich heiße Lea.','Wie geht es Ihnen?'])assert.deepEqual(directionTags(booth,v),[])
assert.deepEqual(directionTags(booth,'Nach '+city),['K1:follow'])
assert.deepEqual(directionTags(booth,'Von '+city),['K1:violate'])
assert.deepEqual(directionTags(booth,'Nach Hamburg, bitte.'),['K1:violate'])
assert.deepEqual(directionTags(talk(2),'Nach Hamburg'),[])
for(const [d,i,good,bad] of [
 [3,0,'Zwei Tassen Kaffee, bitte.','Drei Tassen Kaffee, bitte.'],
 [3,1,'Ich hätte gerne drei Brötchen.','Ich hätte gerne zwei Brötchen.'],
 [8,0,'Ich wohne im 3. Stock.','Ich wohne im 4. Stock.'],
 [12,0,'Wo geht es zum Bahnhof?','Wo geht es zur Post?'],
 [16,1,'Mir ist die Hose zu groß.','Mir ist die Hose zu klein.'],
 [18,1,'Heute habe ich leider keine Zeit.','Ich habe heute keine Zeit.'],
 [20,0,'Wo stehen die Bücher?','Wo ist das Buch?'],
 [26,1,'Ich bin gestern nach Bonn gefahren.','Ich fahre nach Bonn.'],
 [28,0,'Könntest du das Fenster aufmachen?','Könntest du das Fenster zumachen?']
]){
 assert(matchLine(move(d,i),good),good)
 assert(!matchLine(move(d,i),bad),bad)
}
assert.equal(repair(talk(17),'Wann fängt die Besprechung?').tag,'可分动词')
assert.equal(repair(talk(5),'Die Wohnung ist noch frei?').tag,'词序')
assert.equal(repair(talk(3),'Zwei Brötchne, bitte.').tag,'拼写')
assert(matchLine(talk(3),'Guten Morgen! Ich hätte gerne 2 Brötchen, bitte.'))
assert(matchLine(talk(7),'Kannst du mir bitte mit dem Tisch helfen?'))
assert(matchLine(talk(16),'Darf ich die Jacke bitte anprobieren?'))
assert.equal(feedback(talk(1),{seenModel:true,value:'Nach '+city}),'model')
const profiles=()=>setup({})
const keys=new Set()
function audio(line,v=0){
 assert(line&&typeof line==='string')
 assert(voices[v+line],'Voice missing for '+v+' '+line)
 keys.add(v+line)
}
for(const [text,v] of [...stationLines,...usageAudio,...phoneAudio,...homeLines,...lines,...neighborAudio,...peerAudio,...transforms,...shifts,...responses,...shortAudio,...sounds,...examLines])audio(text,v)
for(const id of new Set(Object.values(voices))){
 const url=new URL('../audio/'+id+'.mp3',import.meta.url)
 assert(statSync(url).size>1000,id)
 const b=readFileSync(url)
 assert(b[0]===255||b.subarray(0,3).toString()==='ID3',id)
}
assert.deepEqual([plans.length,patterns.length,readingPath.length,episodes.length],[30,30,30,29])
assert.deepEqual([words.length,groups.length,groups.flatMap(g=>g.items).length,coverage.length],[685,13,205,311])
assert.deepEqual([all.length,new Set(all.map(x=>x.id)).size,new Set(activeList.flat().map(w=>w.de)).size],[1201,1201,330])
assert.equal(core.filter(x=>lookup(x.de)).length,274)
assert.equal(core.filter(x=>x.active).length,330)
for(const [name,n] of Object.entries({'交际':58,'策略':25,'概念':52,'主题':48,'语法':128}))assert.equal(goals.filter(g=>g.category===name).length,n)
const learner=profiles()
let checks=0
for(const card of all){
 assert(card.zh&&card.de&&card.page,card.id)
 audio(card.de)
 if(card.example){audio(card.example);assert(card.translation)}
 for(const mode of ['mix','read','hear','write',...(card.example?['sentence']:[])])for(const mute of [false,true]){
  const z=quiz(card,mode,learner,mute,29)
  if(mute)assert(!z.sound)
  if(z.isChoice){
   assert(z.choices.length>=2&&z.choices.includes(card))
   assert.equal(new Set(z.choices.map(k=>z.ex?k.translation:k.zh)).size,z.choices.length)
  }else assert(spelling(card,card.de))
  if(z.sound)audio(z.query)
  checks++
 }
}
assert.equal(Object.keys(usage).length,330)
assert.deepEqual(Object.keys(usage),activeList.flat().map(w=>w.de))
for(const word of activeList.flat()){
 const p=profiles(),now=Date.now()-2*dateMs,u=usage[word.de]
 assert(u.fill&&u.zh&&u.hint&&u.line&&!/[\[\]~|]/.test(u.line)&&!u.line.includes('undefined'))
 const q=quiz(word,'blank',p,false,10)
 assert(q.use===u&&!q.isChoice&&!q.sound)
 assert(inSentence(q,u.fill)&&inSentence(q,u.line)&&!inSentence(q,''))
 for(const line of u.accept)assert(inSentence(q,line))
 record(word,p,'active','right',now)
 assert.equal(quiz(word,'mix',p,false).mode,'blank')
 record(word,p,'blank','right',now+dateMs)
 assert.equal(trace([word],p).applied,1)
 assert.equal(trace([word],p).stable,1)
 assert.notEqual(quiz(word,'mix',p,false).mode,'blank')
}
const heard=new Set()
const speakable=t=>{
 assert(t.tip&&t.goal&&t.answer)
 if(t.de)audio(t.de,t.v)
 audio(t.answer)
 for(const a of [t.answer,...t.alt]){
  assert(a&&matchLine(t,a),t.goal+' '+a)
 }
 assert(!matchLine(t,'---'))
 if(t.decoy)assert(!matchLine(t,t.decoy[0]))
}
const listeningCase=t=>{
 assert(t.zh&&t.goal&&t.tip)
 const cuts=segments(t)
 assert(cuts.length>=2&&cuts.length<=4)
 assert.equal(cuts.join(' '),t.de)
 audio(t.de,t.v);for(const s of cuts)audio(s,t.v)
 heard.add(t.de)
 assert(judge(t,t.answer))
 if(t.pool.length)assert(t.answer.split('+').every(w=>t.pool.includes(w)))
 if(t.format==='basket')assert(judge(t,t.answer.split('+').reverse().join('+')))
 if(t.format==='clock')assert(judge(t,t.answer.replace(':','')))
 if(t.format==='price')assert(Number(t.answer)%10===0&&+t.answer>0)
}
for(let seed=0;seed<768;seed++){
 for(const hard of [false,true]){
  const t=arrival(seed,hard)
  listeningCase(t)
  assert.equal(choices(t,seed).length,hard?3:2)
 }
 const t=talk(1,seed)
 speakable(t)
 assert(!matchLine(t,t.answer.replace('Nach','Von')))
 assert(matchLine(t,'Eine Fahrkarte '+t.answer.toLowerCase()))
 for(let i=0;i<4;i++)listeningCase(listening(1,i,seed))
 for(let i=0;i<2;i++)assert.equal(listening(1,i,seed).answer,listening(1,i+2,seed).answer)
}
for(const d of plans){
 const k=d.day,pat=patterns[k-1]
 assert.equal(pat.day,k)
 assert(d.refs.includes(pat.chapter))
 assert(d.refs.every(n=>chapters[n]?.[0]))
 assert(d.anchors.length===5&&d.anchors.every(a=>words.find(w=>w.de===a)))
 assert(coverage.some(z=>z.day===k)&&words.some(z=>z.day===k))
 assert(d.unit>=1&&d.unit<=10&&d.pages&&readingPath[k-1]&&pat.hint&&pat.tip)
 for(const t of pat.changes)assert(t.goal&&t.line&&t.line!==pat.example,pat.title)
 audio(d.sample)
 for(const v of [talk(k),move(k),move(k,1),follow(k,0),follow(k,1),...(k>1?[reply(k)]:[])])speakable(v)
 for(const z of [job(k),craft(k,0),craft(k,1)]){
  assert(z.answer&&z.other&&z.explain&&z.goal&&z.de&&z.tip)
  assert(judge(z,z.answer)&&!judge(z,z.other))
  assert.deepEqual(choices(z,11).slice().sort(),[z.answer,z.other].sort())
 }
 for(let n=0;n<4;n++){
  const t=listening(k,n,101)
  listeningCase(t)
  const parts=keyParts(t,k,n)
  assert(parts.keys.length&&parts.keys.every(j=>parts.split[j]),'signal '+k+' / '+n+' '+parts.split.join('|')+' '+parts.keys)
 }
}
assert.equal(heard.size,143)
// Hints should refer to the task at hand. A place that was not mentioned is
// different from a place that was explicitly ruled out by the speaker.
for(let seed=0;seed<6;seed++){
 const t=arrival(seed,true), clue=keyParts(t,1,seed)
 const actual=clue.keys.map(i=>clue.split[i]).join(' ')
 assert(actual.includes(t.answer)&&!actual.includes(t.excluded))
 assert(t.de.includes('nicht nach '+t.excluded))
 const wrong=t.pool.find(x=>!t.de.includes(x))
 assert.match(hearingMiss(t,t.excluded).text,/nicht nach/)
 assert.match(hearingMiss(t,wrong).text,/没提到/)
 for(const n of [t.excluded,wrong])assert(!hearingMiss(t,n).text.includes('清单'))
}
const missFormats=new Set()
for(let d=1;d<=30;d++)for(let i=0;i<4;i++){
 const t=listening(d,i,36)
 const a=t.answer.split('+')
 const miss={digits:'8',clock:'28:90',price:String(+t.answer+10),platform:t.excluded||'99',basket:'other',
  walk:a.slice().reverse().join('+'),order:a.slice().reverse().join('+')}[t.format]
 const error=hearingMiss(t,miss,keyParts(t,d,i).name)
 assert(error.tag&&error.text&&error.text.length>7)
 assert(!error.text.includes('undefined'))
 assert(!error.text.includes('取消，保留')||t.format==='basket')
 if(t.format==='walk'||t.format==='order')assert(error.text.includes('撤回'))
 if(t.format==='clock')assert(error.text.includes('小时'))
 if(t.format==='platform')assert.equal(error.text.includes('nicht'),!!t.excluded)
 if(t.format==='price')assert(error.text.includes('付多'))
 missFormats.add(t.format)
}
assert.equal(missFormats.size,7)
for(const w of [320,375,390,768,1280,1800]){
 const zone=w>1024?.51:1
 for(const n of [2,3]){
  const bounds=signGeometry(w,w<401?234:590,zone,n)
  for(const [i,b] of bounds.entries()){
   assert(b.x>=0&&b.y>=65&&b.w>=44&&b.h>=44)
   assert(b.x+b.w<=w*zone)
   if(i)assert(b.x>=bounds[i-1].x+bounds[i-1].w+8)
  }
 }
}
for(let i=0;i<3;i++){
 const a=passenger(i),b=passenger(i,1)
 for(const z of [a,b]){
  assert(!z.answer.includes(arrival(i).answer))
  assert(z.de.includes('aus '+arrival(i).answer))
  assert(z.de.includes('nach '+z.answer.split(' ')[0]))
  audio(z.de)
 }
 assert.notEqual(a.answer,b.answer)
 assert(a.de.indexOf('aus ')<a.de.indexOf('nach '))
 assert(b.de.indexOf('aus ')>b.de.indexOf('nach '))
}
const start=Date.UTC(2026,6,5,11)
for(const pace of ['auto','guide','rush']){
 for(const hint of [true,false]){
  const p=profiles()
  p.pace=pace
  let n=0
  for(let k=1;k<=30;k++){
   const g=born({seed:317*k,day:k})
   for(const [i,key] of order(k).entries()){
    g.step=i;g.state={};prepare(g,p)
    const s=g.state,t=activity(g)
    assert.equal(s.key,key)
    if(pace==='guide')assert.equal(s.speed,0)
    if(pace==='rush')assert.equal(s.speed,2)
    if(k===1&&i===2)assert.equal(s.advanced,pace==='rush'||pace==='auto'&&!hint)
    s.played=true;s.aid=hint
    const mark=feedback(t,s)
    const rec=markEvidence(p,k,key,t,s,mark,start)
    g.proof.push({key,mark})
    assert.equal(rec.level,hint?1:2)
    assert.equal(rec.due,start+(hint?6:24)*3600000)
    const a=recap(p,k,key,i)
    assert.notEqual(norm(signatureOf(a.t)),norm(signatureOf(t)))
    assert(judge(a.t,a.t.answer))
    n++
   }
   p.done[k]={at:start}
  }
  assert.equal(n,110)
  assert.equal(queue(p,start+5*3600000).length,0)
  assert.equal(queue(p,start+8*3600000).length,hint?110:0)
  assert.equal(queue(p,start+dateMs).length,110)
 }
}
const p=profiles(),key='listen',h=listening(1,0,136)
const got=(t,at,mark='audio')=>markEvidence(p,1,key,t,{index:0,tries:0},mark,at)
assert.equal(got(h,start).level,2)
assert.equal(got(h,start+dateMs).level,2)
const different=recap(p,1,key).t
assert.equal(got(different,start+dateMs).level,3)
assert.equal(p.skills['1:listen'].due,start+4*dateMs)
assert.equal(got(h,start+4*dateMs,'miss').level,1)
assert.equal(got(h,start+5*dateMs).level,2)
// Self ratings have their own schedule and can never become independent evidence.
for(const mode of ['mic','asr','oral']){
 const ledger=profiles()
 const say=(at,task,mark=mode,s={})=>markEvidence(ledger,1,'talk',task,{tries:0,index:0,...s},mark,start+at*dateMs)
 const x=say(0,talk(1))
 assert.equal(x.due,start+dateMs)
 say(.2,talk(1))
 assert.equal(x.due,start+dateMs)
 say(1,move(1,1))
 assert.equal(x.due,start+4*dateMs)
 say(4,move(1,0))
 assert.equal(x.due,start+11*dateMs)
 assert.equal(x.right,0)
 assert.equal(x.level,1)
 assert.equal(x.successes.length,0)
 say(11,talk(1),'oralHelp',{selfGuided:true})
 assert.equal(x.due,start+11.25*dateMs)
 assert(!x.voice&&x.weak)
 assert.equal(say(12,talk(1),'written').level,2)
}
for(const day of [12,30])for(let i=0;i<4;i++){
 const walk=listening(day,i)
 const arrows=walk.answer.split('+')
 assert.equal(walk.format,'walk')
 assert.deepEqual(directions(walk).match(/[←↑→]/g),arrows)
 assert.equal(new Set(waypoints(arrows).map(x=>x.join('.'))).size,4)
}
assert.deepEqual(waypoints(['→','↑','←']),[[73,97],[103,97],[133,97],[133,62]])
for(let i=0;i<4;i++){
 const a=listening(1,i,36)
 for(const v of a.pool){
  const mentioned=a.de.toLowerCase().includes(a.dict[v])
  assert.deepEqual(platformTags(a,v),v===a.answer?['K2:follow']:mentioned?['K2:violate']:[])
 }
}
const a=activeList[0]
assert.equal(quiz(a[0],'mix',p).mode,'ear')
record(a[0],p,'ear','right',start)
record(a[0],p,'ear','right',start+3600000)
assert.equal(quiz(a[1],'mix',p).mode,'ear')
record(a[1],p,'ear','right',start)
assert.equal(quiz(a[2],'mix',p).mode,'active')
record(a[2],p,'active','miss',start)
assert.equal(quiz(a[3],'mix',p).mode,'ear')
assert.equal(dueWords(p,start+7*3600000).length,1)
record(a[0],p,'ear','right',start+dateMs)
assert.equal(trace(a,p).stable,0)
record(a[0],p,'active','right',start+2*dateMs)
assert.equal(trace(a,p).stable,1)
assert.equal(letters.length,30)
const contrast=Array.from({length:6},(_,i)=>pairs(i)).flat()
assert.equal(new Set(contrast.map(t=>t.id)).size,72)
for(const z of contrast){
 assert(z.goal&&z.answer&&z.other&&z.why&&z.answer!==z.other)
 audio(z.line,z.v)
}
const objective=(x,n)=>{
 assert(x.q&&x.why&&x.opts.length===n&&x.opts[x.key]&&new Set(x.opts).size===n,x.q)
 if(x.pics?.length)assert.equal(x.pics.length,n)
}
for(let k=0;k<6;k++){
 assert.equal(forms[k].fields.length,5)
 for(const [,answers] of forms[k].fields)for(const answer of answers.split('|'))assert(valid(answers,answer))
 assert.equal(messages[k].points.length,3)
 assert(messages[k].checklist[messages[k].gap])
 assert(countWords(messages[k].solution)>=23)
 assert.deepEqual(oral(k).map(z=>z.length),[3,2,2])
 for(const [i,x] of soundTests[k].entries())objective(x,i===1?2:3)
 for(const x of readingTests[k])objective(x,2)
}
{
 const used={}
 for(let k=0;k<18;k++){
  const t=unseenJury(used,1)
  assert(t&&t.unit>=0&&t.unit<6&&t.goal&&t.why&&t.pair[t.index])
  assert(t.pair.length===2&&t.pair[0]!==t.pair[1])
  assert(!used[t.id])
  used[t.id]=true
 }
 assert(!unseenJury(used,0))
 assert.equal(jury.filter(x=>x.index===1).length,9)
 assert.equal(chat.length,30)
 assert(chat.every(z=>z.zh&&z.de&&z.reply&&z.meaning))
}
assert.equal(calls.length,6)
for(const c of calls){
 assert.equal(c.paths.length,2)
 for(const r of c.paths){
  assert(r.line&&r.key&&r.action&&r.why&&r.t.goal&&r.translation&&r.line.includes(r.key))
  assert.equal(r.choices.length,c.paths[0].id[0]<2?2:3)
  assert.equal(new Set(r.choices).size,r.choices.length)
  assert(judge(r.t,r.t.answer))
  for(const line of r.t.alt)assert(judge(r.t,line))
  assert(!judge(r.t,c.paths[1-r.index].t.answer))
 }
}
assert.equal(papers.length,5)
const estimates=[]
for(const form of papers){
 assert.deepEqual([form.h.length,form.r.length,form.form[3].length,form.mail[1].length,form.s.length],[15,15,5,3,11])
 for(const [i,x] of form.h.entries())objective(x,i>=6&&i<10?2:3)
 for(const x of form.r)objective(x,2)
 for(const s of form.s)if(s.icon)assert(picture(s.icon).startsWith('<svg'))
 assert.equal(form.s.reduce((total,s)=>total+s.max,0),15)
 const g=[3,3,3,1,...form.s.map(z=>z.max)]
 const r={fresh:true,strict:true,heard:15,honest:true,h:form.h.map(x=>x.key),r:form.r.map(x=>x.key),
  w:form.form[3].map(([,ans])=>ans.split('|')[0]),mail:form.mail[2],s:form.s.map(()=>true),g}
 const est=extra=>estimate(form,{...r,...extra})
 assert.deepEqual(est(),{marks:[15,15,15,15],score:100,eligible:true})
 assert.deepEqual(breakdownOf(form,r).map(x=>x.points),[6,4,5,5,5,5,5,10,3,6,6])
 assert(!fromExam(form,r,{},0,false))
 const bins=[['h',0],['h',6],['h',10],['r',0],['r',5],['r',10],['w',0],['g',0],['g',4],['g',7],['g',11]]
 bins.forEach(([key,n],part)=>{
  const v=structuredClone(r)
  v.finishedAt=700
  v[key][n]=key==='g'?v[key][n]/2:key==='w'?'???':Number(!v[key][n])
  const sample=fromExam(form,v,{},2,false)
  assert.equal(sample.part,part)
  assert.equal(sample.id,'part-2-'+part)
  assert(sample.hint.length>12)
  assert.equal(!!fromExam(form,v,{},2,true),part>=3&&part<=7)
  const z={lab:{history:{[2+'-'+part]:{at:699,part}}}}
  assert.equal(fromExam(form,v,z,2,false).unit,3)
  z.lab.history['2-'+part].at=701
  assert(!fromExam(form,v,z,2,false))
 })
 assert(!fromExam(form,{...r,h:[],w:[],s:[],mail:'',g:[],r:[]},{},2,false))
 const edge=g.map((v,i)=>i<4?v:0)
 assert.equal(est({g:edge}).score,75)
 assert.equal(est({g:edge,h:[null,...r.h.slice(1)]}).score,73)
 assert.equal(est({g:edge,h:r.h.map((x,i)=>i<9?+!x:x)}).score,60)
 for(const invalid of [{h:r.h.slice(1)},{w:[' ',...r.w.slice(1)]},{r:[]},{fresh:false},{reason:'interrupted'},{g:[]},{strict:false},{honest:false},{heard:14},{s:[false,...r.s.slice(1)]},{mail:'  '}])
  assert(!est(invalid).eligible,form.id+' '+Object.keys(invalid))
 estimates.push({id:form.id,...r,...est({g:edge})})
}
const [x,y,z]=estimates
assert.equal(streak([x,y]).now,2)
assert.equal(streak([x,x]).now,1)
assert.equal(streak([x,{...y,fresh:false},z]).now,2)
assert.equal(streak([x,{...y,eligible:false},z]).now,1)
const plan=profiles()
assert.equal(matrix(plan).length,4)
assert.equal(pickFor(plan,born({day:1}),null,false).id,'back')
assert.deepEqual(freshPart(plan,3,[2]),{unit:3,part:2,prev:undefined})
for(const length of [5,15,30])for(const muted of [true,false]){
 const learner=profiles()
 learner.minutes=length
 const g=born({day:1,seed:36})
 const route=(t=start)=>budget(learner,g,null,muted,t)
 assert.equal(route().steps.length,({5:1,15:3,30:5})[length])
 assert.equal(route().tip.id,'back')
 g.done='won';learner.done[1]={at:start}
 assert.equal(route().finished,length===5)
 if(length>5){
  assert.equal(route().tip.id,'reverse')
  learner.recent.push({at:start,day:1,key:'job',source:'optional'})
  assert.equal(route().tip.id,'fresh-1')
  record(activeList[0][0],learner,'ear','right',start)
  assert.equal(route().finished,length===15)
 }
 if(length===30){
  assert.equal(route().tip.id,'change-1')
  learner.patterns={1:{turn:1,results:[{at:start}]}}
  assert.equal(route().tip.id,muted?'part-0-3':'part-0-0')
  learner.lab={recent:[{at:start,part:0}]}
  assert(route().finished)
 }
 assert(!route(start+dateMs).finished)
 assert.equal(route(start+dateMs).tip.id,'visit-2')
}
console.log('OK',JSON.stringify({stories:30,steps:110,goals:goals.length,cards:all.length,contexts:Object.keys(usage).length,quizChecks:checks,
 hearing:heard.size,contrasts:contrast.length,unitTasks:66,peerCases:jury.length,calls:calls.flatMap(c=>c.paths).length,wordLocations:274,fourPartPapers:papers.length,auditedVoiceKeys:keys.size,files:new Set(Object.values(voices)).size}))
