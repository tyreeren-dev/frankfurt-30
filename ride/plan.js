// Build a suggestion from identifiable work. There is no running percentage
// for "knowing A1", and a completed story never counts as a passed exam.
import {fromExam} from '../exam/after.js'
import {papers} from '../exam/papers.js'
import {labels,sectionsByPart} from './bench.js'
import {scheduledReview,clean,ruleName,tag} from './model.js'
import {dueWords,trace,activeList,core} from './catalog.js'
import {pairs,topics} from './phonics.js'

const titles=['听力','阅读','写作','口语']
const focus=[[0,1,2],[3,4,5],[6,7],[8,9,10]]
const earForDay=[1,0,3,1,3,1,4,2,1,4,2,1,2,3,1,1,4,5,2,5,4,5,2,2,4,1,4,3,2,2]
const dayMs=24*3600000
export function matrix(p) {
 const h=Object.values(p.lab?.history||{})
 return titles.map((name,i)=>{
  const group=h.filter(t=>sectionsByPart[t.part]===i)
  const helped=group.filter(t=>t.help).length
  const count=group.length
  const self=group.filter(t=>t.mark==='自评').length
  const silent=group.filter(t=>t.mark==='笔答自评').length
  const independent=group.filter(t=>!t.help&&t.score===t.max&&t.part<7).length
  const total=focus[i].length*6
  return {name,i,count,total,independent,self,helped,silent}
 })
}
export function freshPart(p,unit,parts,now=Date.now(),allowOld=false){
 const log=p.lab?.history||{}
 // A different chapter is a better test than pressing the same answer twice.
 const order=Array.from({length:6},(_,i)=>(i+unit)%6)
 const options=order.flatMap(u=>parts.map(part=>({unit:u,part,prev:log[u+'-'+part]})))
 const counts=Object.values(log).reduce((a,v)=>{a[v.part]=(a[v.part]||0)+1;return a},{})
 const unseen=options.filter(x=>!x.prev).sort((a,b)=>(counts[a.part]||0)-(counts[b.part]||0))[0]
 if(unseen||!allowOld)return unseen
 return options.filter(x=>now-x.prev.at>=dayMs).sort((x,y)=>x.prev.at-y.prev.at)[0]
}
export function pickFor(p,g,exam,mute,now=Date.now()){
 const unit=Math.floor((g.day-1)/5), k=g.day
 const active=g.done==='playing',start=new Date(now).setHours(0,0,0,0)
 const today=t=>t?.at>=start&&t.at<=now
 const last=p.recent.filter(today)
 const tasks=(p.lab?.recent||[]).filter(today)
 const tip=(id,title,why,button)=>({id,title,why,button})
 const part=(x,why)=>tip('part-'+x.unit+'-'+x.part,'第 '+(x.unit+1)+' 章 · '+labels[x.part],why,'开始这项练习')
 const next=Array.from({length:30},(_,i)=>(g.day+i)%30+1).find(d=>!p.done[d])
 const continueStory=active?tip('back','第 '+g.day+' 天 · '+tag(k),g.step?'保留了做到一半的任务。先看看下一位街坊需要什么。':'先完成一个生活任务。需要帮忙就看技巧，已经会了可以直接作答。','回到剧情'):
   next?tip('visit-'+next,'第 '+next+' 天 · '+tag(next),'今天可以先收工。还有时间，就把刚用过的一招带去新地方。','继续下一天'):null
 if(g.done==='lost')return tip('back','去赶下一班','可以只练新的广播。刚才的车票还有效。','回车站')
 if(active&&g.step===0&&!Object.keys(p.done).length&&!p.recent.length&&!exam?.history?.some(x=>x.eligible))return mute&&g.day===1?
  tip('back','先读 Lea 的留言','静音练习会显示原文，之后开声音就能听新句子。','开始第一步'):continueStory
 const reviews=scheduledReview(p,mute,now)
 const lastCheck=p.recent.filter(t=>t.source==='review').at(-1)
 const lastStory=Math.max(0,...Object.values(p.done).map(t=>t.at||0))
 const newPaper=exam?.history?.filter(x=>x.eligible).at(-1)
 const examTime=exam?.first?.[newPaper?.id]?.finishedAt||0
 // Even following just one suggestion per day must lead somewhere new.
 if(continueStory&&lastCheck&&lastCheck.at>=lastStory&&lastStory<start&&examTime<=lastCheck.at)
  return continueStory
 if(reviews.length&&!last.some(x=>x.source==='review')){
  const f=reviews[0]
  return tip('check','第 '+f.day+' 天 · '+ruleName(f.key),(f.weak?'上次这里用过帮助或没有答对。':'到了隔一段时间再验证的时候。')+'换个情境试一次，今天建议最多 '+Math.min(3,reviews.length)+' 项。','做一轮复习')
 }
 if(active&&(g.step||g.state?.value))return continueStory
 const lastExam=exam?.history?.filter(x=>x.eligible&&x.marks?.length===4).at(-1)
 if(lastExam&&!tasks.length){
  const first=exam.first?.[lastExam.id]
  const newCase=fromExam(papers.find(z=>z.id===lastExam.id),first,p,unit,mute)
  if(newCase)return part(newCase,'上次限时首考 · '+newCase.detail+'。'+newCase.hint)
  const low=lastExam.marks.indexOf(Math.min(...lastExam.marks))
  const x=freshPart(p,unit,focus[low],now)
  if(!first?.finishedAt&&x&&lastExam.marks[low]<13&&(!mute||low===1||low===2))
   return part(x,'上次有效首考里，'+titles[low]+'估分 '+lastExam.marks[low]+'/15，是得分较低的一项。先用未见的分项练习，留住整卷。')
 }
 const earHistory=p.earGym?.history||[]
 const audible=last.filter(x=>x.mark!=='pass'&&['arrival','listen'].includes(x.key)).at(-1)
 const weakEar=audible&&!clean(audible.mark)
 if(weakEar&&!mute&&!earHistory.some(today)){
  const n=earForDay[audible.day-1]
  if(pairs(n).some(x=>!p.earGym?.book[x.id]||p.earGym.book[x.id].due<=now))
   return tip('listen-'+n,'听辨站 · '+topics[n][0],'刚才的听力还需要确认。只抓一个区别，听对就换到有干扰的说法。','听一小轮')
 }
 if(!active&&k===1&&!p.skills['1:job'])return tip('reverse','换你来卖票','乘客说了两座城。只开一张票，你得分清他说的来处和去处。','试一次换位')
 if(!active&&!mute&&!last.some(x=>x.key==='reply'||['mic','micHelp','oral','oralHelp','asr'].includes(x.mark))&&!p.skills[k+':reply'])
  return tip('follow','试着接一句','你已经做完今天的事。让对方多问一句，先开口回答，再核对意思。','听一句接话')
 const lab=p.lab?.recent||[]
 const weak=lab.at(-1)
 if(weak&&lab.at(-2)?.part!==weak.part&&(weak.help||weak.score<weak.max)&&tasks.length<2&&(!mute||[1,2].includes(sectionsByPart[weak.part]))){
  const x=freshPart(p,(weak.unit+1)%6,[weak.part],now)
  if(x)return part(x,'刚练过的「'+labels[weak.part]+'」还需要确认。试一份材料不同、要求相同的新任务。')
 }
 if(!tasks.length&&!active&&(k%5===0||k>=3)){
  const sections=matrix(p).sort((a,b)=>a.count/a.total-b.count/b.total)
  for(const f of sections){
   if(mute&&(f.i===0||f.i===3))continue
   const x=freshPart(p,unit,focus[f.i],now)
   if(x)return part(x,'今天只补一项。「'+f.name+'」这一组的分项进度为 '+f.count+' / '+f.total+'，练完可以直接收工。')
  }
 }
 if(!Object.values(p.vocab).some(v=>v.last>=start)&&dueWords(p,now).length)
  return tip('words','换种方式想起来','有到期的词，先练最多五张。会的直接跳过，不用把整组刷完。','练到期的词')
 if(continueStory)return continueStory
 const x=freshPart(p,unit,mute?[3,4,5,6,7]:[0,8,1,9,2,10,3,4,5,6,7],now)
 if(x&&tasks.length<2)return part(x,'主线已走完。还有没试过的题型材料，可以从这一项开始。')
 if(exam?.run)return tip('exam','继续整卷练习','已有一份尚未结束的试卷，可以从保存的位置接着练习。','查看试卷')
 return tip('file','下一次完整检查','今天练到这里就好。下次留出一整段时间，做未见过的卷，或对照官方练习。','查看备考安排')
}
export function inventory(p){
 const list=Object.values(p.skills)
 return {core:trace(core,p),active:trace(activeList.flat(),p),rechecked:list.filter(x=>x.level>=3).length,
  had:list.length,alone:list.filter(x=>x.level>=2).length,ear:Object.values(p.earGym?.book||{}).filter(v=>v.heard).length}
}
