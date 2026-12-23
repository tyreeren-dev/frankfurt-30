import {pickFor,freshPart,matrix} from './plan.js'
import {queue,tag,clean} from './model.js'
import {deck,dueWords} from './catalog.js'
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
 const due=queue(p,now).filter(r=>!mute||!['arrival','listen'].includes(r.key))
 const lex=Object.values(p.vocab).some(r=>current(r.last))
 const pattern=Object.values(p.patterns||{}).some(o=>o.results?.some(today))
 const partDone=(p.lab?.recent||[]).some(today)
 const output=Object.values(p.calls||{}).some(today)||(p.earGym?.history||[]).some(today)||
     recent.some(t=>t.source==='optional')
 const grammarDay=range(k-1,30).map(i=>i+1).find(d=>(d===k||p.done[d])&&(p.patterns?.[d]?.turn||0)<2)
 const exercise=grammarDay&&tip('change-'+grammarDay,'变一句 · '+patterns[grammarDay-1].title,
  '只换一个条件。先开口或写下来，再看句子哪里变了。只做一次。','试一句')
 const dueLex=dueWords(p,now)
 const left=deck(k).filter(w=>!p.vocab[w.id])
 const words=dueLex.length?tip('words','把用过的词想起来','有词到了复习时间。先练最多五张，同一轮不重出。','复习到期词'):
  left.length?tip('fresh-'+k,'第 '+k+' 天 · 口袋练习','从刚遇到的场景里挑 '+Math.min(5,left.length)+' 个新词。熟悉的可直接跳过，听懂后试写。','从第一个词开始'):null
 if(!goal){
  const extra=g.done==='won'&&k>=2&&auto.id.startsWith('visit-')
  const needs=recent.some(x=>x.day===k&&['talk','reply'].includes(x.key)&&!clean(x.mark))
  const use=extra&&needs&&!pattern&&exercise?exercise:extra&&!lex&&words?words:auto
  return {goal,tip:use,steps:[]}
 }
 const story=g.done==='playing'||g.done==='lost'?tip('back','第 '+k+' 天 · '+tag(k),
    g.done==='lost'?'车票仍有效。换一条新广播，或跟着 Lea 上车。':'只办好这一件事。开头没听清，可以单听一小段。','回到剧情'):
    next?tip('visit-'+next,'第 '+next+' 天 · '+tag(next),'今天还没有完成生活任务。试试新的场景。','继续下一天'):null
 const review=due.length?tip('check','先巩固第 '+due[0].day+' 天的难点','先做一轮换题复习。至多 '+Math.min(3,due.length)+' 项，没做完的可以以后再练。','开始这一轮'):null
 const first=(g.done==='lost'||g.done==='playing'&&g.step>0)?story:review||story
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
  if(auto.id.startsWith('part-'))return auto
  const last=exam?.history?.filter(x=>x.eligible&&x.marks?.length===4).at(-1)
  const priorities=matrix(p).filter(z=>!mute||z.i===1||z.i===2)
   .sort((a,b)=>(last?last.marks[a.i]-last.marks[b.i]:0)||a.count/a.total-b.count/b.total)
  for(const q of priorities){
   const choice=freshPart(p,u,labels.map((_,j)=>j).filter(j=>sectionsByPart[j]===q.i),now)
   if(choice)return tip('part-'+choice.unit+'-'+choice.part,q.name+' · '+labels[choice.part],
    '挑一个还没练过的分项。练完就停，五套整卷的首考记录不受影响。','开始分项')
  }
 }
 const actions=[]
 function add(name,done,t){
  if(done||t)actions.push({name,done:!!done,tip:t})
 }
 const section=part()
 add('剧情或复习',lesson||reviewed,first)
 add('听说或换位',output,bridge())
 add('词汇',lex,words)
 add('变一句',pattern,exercise)
 add('考试分项',partDone,section)
 const steps=actions.slice(0,goal===5?1:goal===15?3:5)
 const pending=steps.find(row=>!row.done)
 const done=tip('back','今天这份练习已完成','练过的内容已经记好。复习会换材料，不用回头重复刷。','回到城市')
 return {goal,steps,tip:pending?.tip||done,finished:!pending}
}
