import {pickFor,freshPart,matrix} from './plan.js'
import {scheduledReview,tag,clean} from './model.js'
import {deck,dailyCards} from './catalog.js'
import {patterns} from './patterns.js'
import {labels,sectionsByPart} from './bench.js'
import {calls} from './calls.js'
import {pairs,topics} from './phonics.js'

const range=(first,n)=>Array.from({length:n},(_,i)=>(i+first)%n)
const tip=(id,title,why,button)=>({id,title,why,button})
const minutes=[5,15,30]
// Treat a duration as a choice of scope. No countdown, accumulating debt,
// repeated warm-ups or automatic launches of unseen exams.
export function budget(p,g,exam,mute,now=Date.now()){
 const auto=pickFor(p,g,exam,mute,now)
 const goal=minutes.includes(p.minutes)?p.minutes:0
 const start=new Date(now).setHours(0,0,0,0)
 const current=at=>at>=start&&at<=now
 const today=x=>current(x?.at)
 const recent=p.recent.filter(today)
 const k=g.day,u=Math.floor((k-1)/5)
 const next=range(k,30).map(i=>i+1).find(d=>!p.done[d])
 const lesson=Object.values(p.done).some(today)
 const reviewed=recent.some(t=>t.source==='review')
 const due=scheduledReview(p,mute,now)
 const lex=Object.values(p.vocab).some(r=>current(r.last))
 const pattern=Object.values(p.patterns||{}).some(o=>o.results?.some(today))
 const partDone=(p.lab?.recent||[]).some(today)
 const output=Object.values(p.calls||{}).some(today)||(p.earGym?.history||[]).some(today)||
     recent.some(t=>t.source==='optional')
 const grammarDay=range(k-1,30).map(i=>i+1).find(d=>(d===k||p.done[d])&&(p.patterns?.[d]?.turn||0)<2)
 const exercise=grammarDay&&tip('change-'+grammarDay,'变一句 · '+patterns[grammarDay-1].title,
  '只换一个条件。先开口或写下来，再看句子哪里变了。只做一次。','试一句')
 const cards=dailyCards(p,k,now),old=cards.filter(w=>!!p.vocab[w.id]).length,fresh=cards.length-old
 const firstDeck=deck(k)
 const untouched=firstDeck.every(w=>!p.vocab[w.id])
 const words=!cards.length?null:!old&&untouched?
    tip('fresh-'+k,'第 '+k+' 天 · 口袋练习','从刚遇到的场景里挑 '+fresh+' 个新词。熟悉的可直接跳过，听懂后试写。','从第一个词开始'):
    tip('mix-'+k,'今天的词汇 · '+cards.length+' 张',
      [old&&'到期 '+old+' 张',fresh&&'新词 '+fresh+' 张'].filter(Boolean).join('，')+'。每张只出一次，熟悉的可直接跳过。','练这一轮')
 if(!goal){
  const extra=g.done==='won'&&k>=2&&auto.id.startsWith('visit-')
  const needs=recent.some(x=>x.day===k&&['talk','reply'].includes(x.key)&&!clean(x.mark))
  const newDay=!lesson&&(reviewed||p.recent.filter(t=>t.source==='review').at(-1)?.at>Math.max(0,...Object.values(p.done).map(x=>x.at||0)))
  const use=newDay?auto:extra&&needs&&!pattern&&exercise?exercise:extra&&!lex&&words?words:auto
  return {goal,tip:use,steps:[]}
 }
 const story=g.done==='playing'||g.done==='lost'?tip('back','第 '+k+' 天 · '+tag(k),
    g.done==='lost'?'车票仍有效。换一条新广播，或跟着 Lea 上车。':'只办好这一件事。开头没听清，可以单听一小段。','回到剧情'):
    next?tip('visit-'+next,'第 '+next+' 天 · '+tag(next),'今天还没有完成生活任务。试试新的场景。','继续下一天'):null
 const review=due.length?tip('check','先巩固第 '+due[0].day+' 天的难点','先做一轮换题复习。至多 '+Math.min(3,due.length)+' 项，没做完的可以以后再练。','开始这一轮'):null
 const unfinished=g.done==='lost'||g.done==='playing'&&(g.step>0||g.state?.value||g.state?.started||g.state?.tries)
 const target=lesson||g.done!=='won'?k:next
 const coming=target&&target%5===0?calls[target/5-1]:null
 const feature=coming&&coming.paths.some(r=>!p.calls?.[r.id])
 function bridge(){
  if(k===1&&!p.skills['1:job'])return tip('reverse','换你来卖票','把你刚到的城市作为出发地。找出乘客实际要去的地方。','试一次换位')
  if(!mute&&auto.id.startsWith('listen-'))return auto
  const c=calls[u]
  if(k%5===0&&c.paths.some(r=>!p.calls?.[r.id]))return tip('call-'+u,'接电话 · '+c.title,
    '由你提问，根据答复办事。两种问法任选一种。','接个电话')
  const key=mute?'reply':'follow'
  const rule=p.skills[k+':reply']
  if(!rule||!current(rule.last))return tip('follow','接住对方的下一句',
    key==='reply'?'静音下先读对方的问题，试着写一句能解决问题的答复。':'听对方怎么问。可以直接自己说，再对照示范。','接一句')
  if(!mute){
   const n=range(u,6).find(i=>pairs(i).some(z=>!p.earGym?.book[z.id]||p.earGym.book[z.id].due<=now))
   if(n!==undefined)return tip('listen-'+n,'听辨站 · '+topics[n][0],'对比容易混的说法，至多听三条。','去听辨')
  }
  if(!p.skills[k+':job']||!current(p.skills[k+':job'].last))return tip('reverse','今天你来做决定','站到对方的位置上，找出缺掉的条件。','换位接单')
  return tip('transfer','换个场合说一句','刚才的句式，换一个场合试试。先不看词块。','换句试试')
 }
 function part(){
  const done=new Set(Object.values(p.lab?.history||{}).map(x=>x.part))
  const allowed=i=>!mute||[1,2].includes(sectionsByPart[i])
  const missing=labels.map((_,j)=>j).filter(j=>allowed(j)&&!done.has(j))
  // First experience all accessible task formats. After that, a repeated
  // weakness can get one new parallel item, then another format gets a turn.
  const prev=p.lab?.recent?.at(-1),again=prev&&prev.part===p.lab?.recent?.at(-2)?.part
  if(auto.id.startsWith('part-')){
   const n=Number(auto.id.split('-')[2])
   if((!missing.length||missing.includes(n))&&(!again||prev.part!==n))return auto
  }
  const last=exam?.history?.filter(x=>x.eligible&&x.marks?.length===4).at(-1)
  const weight=x=>x.count/x.total+(last?Math.min(.18,(last.marks[x.i]||0)/80):0)
  const priorities=matrix(p).filter(z=>!mute||z.i===1||z.i===2)
   .sort((a,b)=>weight(a)-weight(b))
  for(const q of priorities){
   const candidates=(missing.length?missing:labels.map((_,j)=>j)).filter(j=>sectionsByPart[j]===q.i)
   const choice=freshPart(p,u,candidates,now)
   if(choice)return tip('part-'+choice.unit+'-'+choice.part,q.name+' · '+labels[choice.part],
    '挑一个还没练过的分项。练完就停，五套整卷的首考记录不受影响。','开始分项')
  }
 }
 const test=part()
 const actions=[]
 function add(name,done,t){
  if(done||t)actions.push({name,done:!!done,tip:t})
 }
 // Do not allow due items to starve progress through the city. In a short
 // session switch back to new material after at most one review-only day.
 if(goal===5){
  const lastCheck=p.recent.filter(t=>t.source==='review').at(-1)?.at||0
  const count=Object.values(p.done).filter(t=>t.at>lastCheck).length
  const checkFirst=!unfinished&&review&&(count>=2||count&&due.some(x=>x.weak))
  add('剧情或复习',lesson||reviewed,checkFirst?review:story||review||bridge())
 }else{
  // Longer plans make space for a story plus a different sort of task.
  // A chapter finale gets a phone call. On other days vary the review batch.
  const mini=goal===15&&target&&[3,4].includes(target%5)&&(partDone||!!test)&&(!reviewed&&!output||partDone)
  const startWithCheck=review&&!reviewed&&!output&&!lesson&&!unfinished&&!feature&&!mini
  if(startWithCheck)add('换题复习',false,review)
  add('生活任务',lesson,story)
  if(mini)add('考试分项',partDone,test)
  else if(!startWithCheck){
   const other=!feature&&review?review:bridge()
   add(reviewed||other===review?'换题复习':'听说或换位',output||reviewed,other)
  }
 }
 add('词汇',lex,words)
 add('变一句',pattern,exercise)
 if(!actions.some(o=>o.name==='考试分项'))add('考试分项',partDone,test)
 const steps=actions.slice(0,goal===5?1:goal===15?3:5)
 const pending=steps.find(row=>!row.done)
 const done=tip('back','今天这份练习已完成','练过的内容已经记好。复习会换材料，不用回头重复刷。','回到城市')
 return {goal,steps,tip:pending?.tip||done,finished:!pending}
}
