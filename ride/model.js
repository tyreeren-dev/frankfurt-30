import {episodes} from '../episodes.js'
import {route} from '../station.js'
import {arrival,listening} from './listen.js'
import {follow} from './exchange.js'
import {talk} from './voices.js'
import {craft} from './drills.js'
import {job,move} from './extra.js'
import {plans} from './curriculum.js'
import {accepts as matchLine} from './repair.js'
import {norm,shuffle} from '../lingua.js'

export const dateMs=86400000
export const int2=n=>String(n).padStart(2,'0')
export const tag=day=>day===1?'中央车站':episodes[day-2].title
export const badges={audio:'裸听',read:'独立阅读',written:'自主造句',mic:'录音自评',micHelp:'录音 · 有提示',part:'分段听',slow:'慢速听',oral:'开口自评',oralHelp:'自评 · 有提示',asr:'转写核对',early:'提前作答',quiet:'看字幕',build:'借助词块',help:'有提示',model:'看过示范',miss:'待巩固',pass:'暂时跳过'}
export const formatNames={ticket:'选终点',platform:'找站台',digits:'填号码',clock:'设提醒',price:'付现金',basket:'选物品',walk:'走路线',order:'排顺序'}
export const pacing={auto:'随表现调整',guide:'多给提示',rush:'少给提示'}
export const stepTitle=t=>t.kind==='hear'?(t.errand?.[0]||formatNames[t.format]):t.kind==='job'?'换位判断':t.kind==='move'?'换个场合':t.kind==='reply'?'回应对方':'开口表达'
export const ruleName=k=>({listen:'听懂指令',arrival:'辨认去向',talk:'主动表达',reply:'即时回应',job:'读懂意图'})[k]
export function setup(db) {
 const ledger=db.progress2??={pace:'auto',score:0,recent:[],skills:{},done:{},logs:{},work:{},vocab:{},tools:{}}
 return ledger
}
export function born(g,revision=0){
 return {...g,road:2,version2:revision,modeAt:null,steps:null,state:{},proof:[],step:0,done:'playing',errors:0,assists:0,draft:''}
}
export function order(day,replay=false) {
 if(day===1)return ['arrival','talk','listen']
 // The action order follows the situation rather than a fixed quiz template.
 const seq=[
 '', 'tjl', 'jtlr','tlj','tljr','jtlr','tlj','tjl','tljr','ljt',
 'tljr','tjlr','jtlr','tlj','jtlr','ltjr','tljr','tjl','jtlr','ltj',
 'tljr','jtlr','tljr','jtlr','tlj','tjlr','tjlr','jtlr','ltjr','tjlr'
 ][day-1].replaceAll(' ','')
 const out=[...seq].map(c=>({t:'talk',l:'listen',j:'job',r:'reply',a:'job'})[c])
 if(replay&&day>1) return out.filter(k=>k!=='job')
 return out
}
const replies=[
 [],['靠窗的座位是你的，告诉 Lea。','Am Fenster.;Ich sitze hier am Fenster.','Wo 问地点，am Fenster 是在窗边。'],
 ['你赶着上班，请打包。','Zum Mitnehmen.;Ich nehme sie mit.;Bitte zum Mitnehmen.','mitnehmen 指带走，hier essen 指在店里吃。'],
 ['婉拒袋子，说你自己有包。','Nein, ich habe eine Tasche.;Ich habe schon eine Tasche.;Nein danke, ich habe schon eine Tasche.','不需要可以先说 Nein, danke，再说明原因。'],
 ['问能不能五点来看房。','Kann ich um fünf kommen?;Geht es um fünf Uhr?;Kann ich die Wohnung um fünf Uhr sehen?','um 放在时刻前，说明你希望几点来。'],
 ['告诉房东你想住这里。','Ich möchte hier wohnen.;Ja, sie gefällt mir.;Ja, die Wohnung gefällt mir.','说住在这里，用 hier wohnen。'],
 ['把桌子送去厨房。','In die Küche.;Bitte in die Küche.;Stell ihn bitte in die Küche.','方向用 in die Küche，位置才用 in der Küche。'],
 ['说喜欢蛋糕，向邻居道谢。','Ja, gerne. Vielen Dank!;Ja, gern. Danke!;Ja, danke für die Einladung.;Gerne, vielen Dank.','喜欢可以说 Ja, sehr gern。再用 Vielen Dank 道谢。'],
 ['向柜员递上护照。','Hier ist mein Pass.;Ja, bitte.;Ja, hier bitte.;Hier, bitte.','递东西用 Hier, bitte 就能表达清楚。'],
 ['包裹重两公斤。','Zwei Kilo.;Das Paket wiegt zwei Kilo.;Es wiegt zwei Kilogramm.;Es wiegt 2 Kilo.','计量单位可以直接接在数字后，zwei Kilo。'],
 ['请师傅说慢一点。','Bitte sprechen Sie langsamer.;Etwas langsamer, bitte.;Langsamer, bitte.;Können Sie etwas langsamer sprechen?','回应对方之前可以请对方放慢语速。'],
 ['告诉对方，现在看见博物馆了。','Ja, ich sehe es.;Jetzt sehe ich es.;Ja, ich sehe das Museum.','Museum 是中性名词，后面可以用 es 指代。'],
 ['说明不舒服已持续两天。','Seit 2 Tagen.;Ich habe seit zwei Tagen Schmerzen.;Zwei Tage.','从过去持续到现在用 seit，后接 zwei Tagen。'],
 ['请再给一个小袋子。','Eine kleine Tüte, bitte.;Ja, eine kleine Tüte, bitte.;Ja, bitte.','Tüte 是阴性。可把 eine kleine Tüte 整块学。'],
 ['告诉店员分开结账。','Getrennt, bitte.;Wir zahlen getrennt.;Bitte getrennt.;Wir möchten getrennt zahlen.','getrennt 是分开付，zusammen 是合付。'],
 ['告诉店员夹克太大。','Leider zu groß.;Die Jacke ist zu groß.;Sie ist zu groß.;Nein, sie ist zu groß.','表示超出合适大小时，用 zu 加形容词。'],
 ['答应马上开窗。','Ja, gern.;Ja, natürlich.;Mache ich gleich.;Ja, ich mache das Fenster gleich auf.','答应帮忙，可以先用 Ja, gern。'],
 ['告诉主管，Lea 会帮你。','Lea.;Lea macht meine Arbeit.;Meine Kollegin Lea.;Lea übernimmt das.','helfen 搭配 mir。也可以直接报姓名。'],
 ['告诉对方你觉得课程很有趣。','Sehr interessant.;Der Kurs ist interessant.;Ich finde den Unterricht interessant.;Ich finde den Kurs interessant.','Wie finden Sie … 问看法，不是在问找东西。'],
 ['说明明天是孩子的妈妈来接。','Seine Mutter.;Seine Mutter kommt morgen.;Seine Mutter holt ihn ab.;Morgen holt ihn seine Mutter ab.','Morgen 开头，变位动词仍占第二位。'],
 ['确认找到了，狗在树下。','Ja, unter dem Baum.;Er ist unter dem Baum.;Ja, da unter dem Baum.','问在哪里用 unter dem Baum。'],
 ['答应明天再来河边跑步。','Ja, gern.;Morgen komme ich wieder.;Ja, ich laufe morgen wieder mit.;Ja, natürlich.;Ja, bis morgen.','再次来是 wiederkommen，回答中 wieder 可以在句尾。'],
 ['谢绝蛋糕，告诉朋友自己已经饱了。','Nein danke, ich bin schon satt.;Ich bin satt, danke.;Nein, ich bin satt.;Danke, ich bin satt.','饱了用 ich bin satt，说不用再吃了可以先道谢。'],
 ['告诉朋友你想坐后面。','Hinten, bitte.;Hinten.;Ich will hinten sitzen.;Ich sitze gern hinten.','hinten 是后面，vorne 是前面。'],
 ['确认这确实是你的包。','Ja, sie gehört mir.;Ja, die Tasche gehört mir.;Das ist meine Tasche.;Ja, meine Tasche.','问是否属于你，可以用 gehört mir。'],
 ['告诉朋友，行李箱带上了。','Ja, ich habe ihn dabei.;Ja, ich habe meinen Koffer dabei.;Ja, natürlich.;Ja, den habe ich dabei.','Koffer 是阳性，作宾语时可以用 ihn 替代。'],
 ['问前台早餐几点开始。','Wann ist das Frühstück?;Um wie viel Uhr gibt es Frühstück?;Wann gibt es das Frühstück?','询问信息时先想要问什么，再选 wann 或 wo。'],
 ['告诉家人，旅途很愉快。','Sehr schön.;Es war sehr schön.;Die Reise war schön.;Sie war toll.','过去的感觉可用 war 加形容词。'],
 ['会中文和一点德语。','Chinesisch und etwas Deutsch.;Ich spreche Chinesisch und ein bisschen Deutsch.;Chinesisch und ein bisschen Deutsch.','语言前不加冠词。etwas 表示一点儿。'],
 ['表达你对这座城市的喜爱。','Sehr gut!;Frankfurt gefällt mir sehr gut.;Ich mag Frankfurt.;Ich finde Frankfurt schön.;Ich liebe Frankfurt.','gefallen 的搭配是某物令我喜欢，Frankfurt gefällt mir。']
]
export function reply(day){
 const ep=episodes[day-2], [goal,others,tip]=replies[day-1]
 const zh=['','你坐在哪里？','带走还是在这里吃？','需要一个袋子吗？','明天您可以来。','房子有两间房，您喜欢吗？','桌子要放在哪里？','您喜欢蛋糕吗？','您带护照了吗？','包裹多重？','能告诉我您的号码吗？','您看到博物馆了吗？','疼多久了？','需要袋子吗？','一起还是分开付？','这件夹克合身吗？','你能打开窗吗？','那么您的工作谁来做？','您觉得这课怎么样？','明天谁来接他？','这是我的狗吗？','你明天还来吗？','还要一块蛋糕吗？','你想坐哪里？','这是您的包吗？','你带行李箱了吗？','您还需要什么吗？','旅途怎么样？','您会哪些语言？','你现在觉得法兰克福怎么样？'][day-1]
 return {kind:'reply',name:ep.name,who:ep.who,de:ep.ask2,zh,v:ep.v,goal,answer:ep.answer2,alt:others.split(';'),tip}
}
export const areaOf=k=>k==='arrival'||k==='listen'?'H':k==='job'?'R':'P'
export function speed(profile,g){
 if(profile.pace==='guide')return 0
 if(profile.pace==='rush')return 2
 const key=g.state.key,skill=areaOf(key)
 const n=profile.by?.[skill]||0
 if(n<0)return 0
 if(n>=3||g.day>20&&n>=1)return 2
 return 1
}
export function prepare(g,p) {
 if(!g.steps)g.steps=order(g.day,g.version2>0)
 if(!g.state)g.state={}
 if(g.done!=='playing'||g.state.key)return
 const key=g.steps[g.step],s=g.state
 s.key=key
 s.speed=speed(p,g)
 // The first successful listening decision buys a twist, not another city drill.
 const first=g.day===1&&key==='listen'
 const advanced=first?p.pace==='rush'||p.pace==='auto'&&g.proof[0]?.mark==='audio':
   s.speed===2||s.speed!==0&&(g.version2>0||p.pace==='auto'&&g.day>=6&&p.by?.H>=1)
 const prev=p.skills[g.day+':listen']?.lastIndex
 const n=(g.seed>>>1)%2
 s.index=key==='listen'?(advanced?2:0)+n:0
 if(key==='listen'&&s.index===prev)s.index^=1
 if(key==='reply'&&g.version2>0){
  const prevReply=p.skills[g.day+':reply']?.signature
  s.exchange=true;s.index=g.version2%2
  if(follow(g.day,s.index).answer===prevReply)s.index^=1
 }
 s.advanced=advanced
 s.tries=0
}
export function activity(g){
 const {day,seed,state:s}=g
 const key=s.key
 if(key==='arrival')return arrival(seed,s.advanced)
 if(key==='listen')return listening(day,s.index,seed)
 if(key==='job')return job(day)
 if(key==='talk')return talk(day,seed)
 if(key==='reply')return s.exchange?follow(day,s.index):reply(day)
 if(key==='move')return move(day,s.index)
}
export function context(g){
 const e=episodes[g.day-2]
 const minutes=(e?.scene===8?19:e?.scene===6?12:e?.scene===3?17:!e?8:9)*60+2+5*g.step+(g.waits||0)
 const time=int2(Math.floor(minutes/60)%24)+':'+int2(minutes%60)
 return {scene:e?.scene??0,person:e?.who??2,location:tag(g.day),time,place:e?.place||'Frankfurt (Main) Hbf',
  reward:e?.reward||'第一张车票',end:e?.end||'列车开往 '+route(g.seed).city+'。Lea 在车站等你，明天一起去办公室。',length:g.steps?.length||3}
}
export {matchLine}
export function judge(t,v) {
 if(['talk','reply','move'].includes(t.kind))return matchLine(t,v)
 if(t.format==='price')return Number(v)===+t.answer
 if(t.format==='clock')return /^\d{1,2}:?\d{2}$/.test(v)&&v.replace(':','').padStart(4,'0')===t.answer.replace(':','')
 if(t.format==='basket')return v.split('+').sort().join('+')===t.answer.split('+').sort().join('+')
 return t.answer===v
}
export function choices(t,seed){
 if(t.kind==='job')return shuffle([t.answer,t.other],seed)
 if(t.format==='platform')return t.pool
 return shuffle(t.pool||[],seed)
}
export const feedback=(t,s)=>{
 if(s.example||s.seenModel)return 'model'
 if(t.kind==='hear'&&(s.text||s.viewedText))return 'quiet'
 if(t.kind==='hear'&&s.segmented)return 'part'
 if(t.kind==='hear'&&s.slow)return 'slow'
 if(s.built||s.tiles)return 'build'
 if(s.tries||s.aid)return 'help'
 if(t.kind==='hear')return s.played?'audio':'early'
 if(t.kind==='job')return 'read'
 if(s.asr)return 'asr'
 return 'written'
}
export const clean=mark=>['audio','read','written'].includes(mark)
export const signatureOf=t=>t.kind==='hear'||t.kind==='job'?t.de:t.answer
export function markEvidence(p,day,key,t,s,mark,now=Date.now()){
 const id=day+':'+key
 const rec=p.skills[id]??={day,key,seen:0,right:0,level:0,last:0,successes:[],fails:0}
 const independent=clean(mark)
 const signature=signatureOf(t)
 const spoken=['mic','asr','oral'].includes(mark)&&!s.tries&&!s.seenModel&&!s.built&&!s.selfGuided&&areaOf(key)==='P'
 const prev=rec.successes.at(-1)
 const later=prev&&now-prev.at>=20*3600000&&norm(prev.sig)!==norm(signature)
 rec.seen++
 rec.last=now
 rec.lastIndex=s.index
 rec.mode=mark
 rec.lastKind=t.kind
 if(mark!=='pass')rec.focus=s.focusTag||''
 rec.signature=signature
 rec.previous=[...(rec.previous||[]),signature].slice(-3)
 p.recent.push({day,key,mark,at:now,tries:s.tries||0,source:s.source||'story'})
 p.recent=p.recent.slice(-80)
 rec.atDay=Object.keys(p.done).length
 // A deferral in a side activity tells us nothing about the learner's
 // listening, reading or speaking. Keep their earlier evidence and pace.
 if(mark==='pass'&&!s.tries){
  rec.due=Math.max(rec.due||0,now+6*3600000)
  return rec
 }
 if(independent){
  rec.right++
  if(!prev||later){
   rec.successes.push({sig:signature,at:now})
   rec.successes=rec.successes.slice(-5)
   rec.level=later?Math.min(4,Math.max(3,rec.level+1)):2
   rec.interval=later?Math.min(3,(rec.interval||0)+1):0
  }
 }else if(s.tries||mark==='miss'){
  rec.fails++
  rec.level=1
  rec.interval=0
  rec.successes=[]
 }else rec.level=Math.max(1,rec.level)
 // Hearing learned in silence never counts as hearing. A self-rating is not speech scoring.
 const weak=!independent&&!spoken
 // An unprompted self-check can space out speaking without awarding objective credit.
 // Never use a second try of the same sentence to stretch the interval.
 const voice=rec.voice
 const voiceLater=voice&&now-voice.at>=20*3600000&&norm(voice.sig)!==norm(signature)
 if(spoken&&(!voice||voiceLater))rec.voice={at:now,sig:signature,interval:voiceLater?Math.min(3,voice.interval+1):0}
 if(weak)delete rec.voice
 const recDays=[1,3,7,14][spoken?rec.voice.interval:rec.interval||0]
 const next=now+(weak?6*3600000:recDays*dateMs)
 if(!rec.due||weak||independent&&(!prev||later)||spoken&&(!voice||voiceLater))rec.due=next
 else if(rec.due<=now)rec.due=now+dateMs
 rec.weak=weak
 const unit=areaOf(key)
 const record=p.by??={H:0,R:0,P:0}
 const delta=independent?2:spoken?1:s.tries||mark==='miss'?-3:
  ['model','help','build','slow','part'].includes(mark)?(s.speed===0?1:-1):0
 record[unit]=Math.min(5,Math.max(-3,(record[unit]||0)+delta))
 return rec
}
export function queue(p,now=Date.now()){
 return Object.values(p.skills).filter(r=>r.due<=now).sort((a,b)=>Number(b.weak)-Number(a.weak)||a.due-b.due)
}
// A recommendation is one short set. Leave the complete list available under 复习.
// Give listening and production a turn even with a backlog of reading errors.
export function scheduledReview(p,mute,now=Date.now()){
 const midnight=new Date(now).setHours(0,0,0,0)
 const due=queue(p,now).filter(r=>r.last<midnight&&(!mute||areaOf(r.key)!=='H'))
 const batch=[]
 const take=r=>{if(r&&batch.length<3&&!batch.includes(r))batch.push(r)}
 take(due[0])
 for(const area of ['H','P','R'])if(!batch.some(t=>areaOf(t.key)===area)){
  take(due.find(t=>areaOf(t.key)===area))
 }
 for(const r of due)take(r)
 return batch
}
export function recap(p,day,key,cycle=0){
 const rec=p.skills[day+':'+key],seen=rec?.seen||0
 const s={tries:0,key,speed:1,index:0}
 // Avoid both the previous attempt and the most recent independent example.
 // Prefer another unused situation before recycling any of the last three.
 const priorities=(rec?.previous||[]).slice().reverse()
 const last=rec?.successes.at(-1)?.sig,voice=rec?.voice?.sig
 const rank=t=>{
  const sig=norm(signatureOf(t))
  if(rec?.signature&&sig===norm(rec.signature))return 10
  if(voice&&sig===norm(voice))return 9
  if(last&&sig===norm(last))return 8
  const j=priorities.findIndex(w=>norm(w)===sig)
  return j<0?0:5-j
 }
 const picks=[]
 const add=(t,index)=>picks.push({t,index,cost:rank(t)})
 if(key==='listen'){
  const index=rec?(rec.lastIndex+2+(seen%2===0?1:0))%4:2
  for(let i=0;i<4;i++){
   const j=(index+i)%4
   const seed=day===1?((seen||1)*29+cycle*7)%600:day*2017
   add(listening(day,j,seed),j)
  }
 }else if(key==='arrival'){
  // Mix both word orders. Even a confident player needs the negation,
  // not an assumption about the first or last place in the message.
  const changeOrder=rec?.signature?.includes('nicht')&&!rec?.signature?.includes('sondern')
  for(let k=0;k<2;k++)for(let j=0;j<3;j++){
   const route=(seen+j)%3+((!!changeOrder)!==!!k?3:0)
   add(arrival(route,true),route)
  }
 }else if(key==='job'){
  for(let i=0;i<3;i++){
   const j=((rec?.lastIndex||0)+1+i)%3
   add(j===0?job(day):craft(day,j-1),j)
  }
 }else if(key==='reply'){
  add(follow(day,0),0);add(follow(day,1),1)
  if(day>1)add(reply(day),2)
 }else{
  add(move(day,0),0);add(move(day,1),1);add(talk(day,cycle+day),2)
 }
 const {t,index}=picks.sort((a,b)=>a.cost-b.cost)[0]
 s.index=index
 if(t.exchange)s.exchange=true
 return {t,s}
}
export const buildTiles=(t,seed)=>shuffle([...(t.pieces||t.answer.replace(/[.,!?]/g,'').split(' ').map(w=>[w,''])),...(t.decoy?[t.decoy]:[])],seed+17)
export const taskTip=(day,t)=>t.tip||plans[day-1].tip
