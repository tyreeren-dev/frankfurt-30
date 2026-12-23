import {inventory,matrix,freshPart} from './plan.js'
import {budget} from './daily.js'
import {labels,sections,sectionsByPart} from './bench.js'
import {plans,sources} from './curriculum.js'
import {db} from '../store.js'
import {modal,esc,icon} from '../ui.js'
import {streak} from '../exam/exam.js'
import {stop,endMic} from '../sound.js'

const b=(k,t,c='tiny')=>'<button data-hub="'+k+'" class="'+c+'">'+t+'</button>'
const small=t=>'<p class="hint">'+t+'</p>'
const scoreRow=(name,n,total)=>'<div class="rStat"><span>'+name+'</span><b>'+n+' / '+total+'</b></div>'
const track=(i,group)=>{
 const detail=[
  '独立听对 '+group.independent,
  '独立读对 '+group.independent,
  '独立填对整表 '+group.independent+' · 短文自评 '+group.self,
  '开口自评 '+group.self+' · 静音笔答 '+group.silent
 ][i]
 return detail+(group.helped?' · 辅助 '+group.helped:'')
}
function breakdown(p,unit){
 const logs=Object.values(p.lab?.history||{})
 const now=Date.now()
 const rows=labels.map((name,i)=>{
  const group=logs.filter(x=>x.part===i)
  const last=group.sort((a,b)=>b.at-a.at)[0]
  const next=freshPart(p,unit,[i],now,true)
  const mode=!last?'':last.mark==='笔答自评'?'静音笔答':last.mark==='跟学'?'跟学':
   i===7?'短文自评':i>=8?'开口自评':last.help?'辅助':'独立'
  const mark=!last?'未练':mode+(i>=7&&last.help&&last.mark==='自评'?' · 有提示':'')+' '+
   (i<6?(last.score?'答对':'待练'):Number(last.score)+'/'+Number(last.max))
  const caption=next?(next.prev?'复练':'第 '+(next.unit+1)+' 章')+icon('next'):'稍后再练'
  const no=i-[0,3,6,8][sectionsByPart[i]]+1
  return '<div class="formatItem"><div><b>'+['听','读','写','说'][sectionsByPart[i]]+no+'　'+name+'</b><small>'+
   group.length+'/6 · '+mark+'</small></div>'+(next?b('part-'+next.unit+'-'+i,'<span class="formatContext">'+name+' </span>'+caption):'<small>'+caption+'</small>')+'</div>'
 })
 return '<details class="formats"><summary>已练题型 '+new Set(logs.map(t=>t.part)).size+' / 11 · 逐项选练</summary>'+
  small('每种题型有六份练习。这里显示最近一次表现，先选未做过的材料，全部做过再间隔一天复练。')+
  (db.mute?small('静音中，听力会显示原文，口语改为笔答。'):'')+rows.join('')+'</details>'
}
export function launch({p,mode:g}){
 const items=matrix(p),v=inventory(p),daily=budget(p,g,db.exam,db.mute),t=daily.tip
 const settings='<div class="lengths" role="group" aria-label="每天练习量">'+[0,5,15,30].map(n=>
  '<button data-hub="minutes-'+n+'" aria-pressed="'+(n===daily.goal)+'">'+(n?n+' 分钟':'按需')+'</button>').join('')+'</div>'
 const trackDay=daily.goal?'<div class="dayList">'+daily.steps.map(x=>'<span class="'+(x.done?'completed':'')+'">'+(x.done?'✓ ':'')+x.name+'</span>').join('')+'</div>':''
 const unit=plans[g.day-1].stage
 const log=db.exam?.history||[],{now,best}=streak(log)
 const last=log.filter(x=>x.eligible).at(-1)
 const amt=Object.keys(p.done).length,n=Object.values(p.done).filter(x=>x.best===2).length
 const list=items.map((s,i)=>{
  const y=freshPart(p,unit,labels.map((_,i)=>i).filter(part=>sectionsByPart[part]===i),Date.now(),true)
  return '<section class="routeSubject"><div><h3>'+s.name+' <small lang="de">'+sections[i]+'</small></h3>'+
   '<strong>'+s.count+' / '+s.total+'</strong></div>'+
   '<progress value="'+s.count+'" max="'+s.total+'" aria-label="'+s.name+'分项尝试进度"></progress>'+
   '<div><span>'+track(i,s)+'</span>'+(y?b('part-'+y.unit+'-'+y.part,(y.prev?'复练':'')+labels[y.part]+icon('next')):'')+'</div></section>'
 }).join('')
 modal('我的 A1 · 练什么','<div id="passport" class="guide2">'+
   settings+'<article class="note2 focusTicket"><div class="rideMeta">'+(daily.goal?'今日练过 '+daily.steps.filter(x=>x.done).length+' / '+daily.steps.length:'下一步建议')+'</div>'+trackDay+'<h3>'+esc(t.title)+'</h3><p>'+esc(t.why)+'</p>'+
   '<div class="rLine">'+b(t.id,t.button,'primary')+(t.id==='back'?b('day','看行程'):b('back','回到剧情'))+'</div>'+(daily.goal?small('按练习量估时，不倒计时。记住这个选择，每天重新计算。打勾表示练过。'):'')+'</article>'+
   '<div class="trackStrip"><b>'+amt+' / 30 天</b><span>独立星 '+n+'</span><span>隔日换题 '+v.rechecked+' 项</span></div>'+
   '<div class="scanLink">'+b('scan-'+g.day,icon('ticket')+'词汇快检','light')+'<small>想提速？只挑没想起的词。</small></div>'+
   '<h3>考场分项 · '+items.reduce((acc,s)=>acc+s.count,0)+' / 66</h3><div class="subjectGrid">'+list+'</div>'+
   small('进度条只记录做过的任务，每项保留最近一次结果。辅助次数与自评可以重叠。静音练习单独记，发音未自动评分。')+
   '<details><summary>剧情和词汇的掌握记录</summary><div class="rStats">'+
   scoreRow('独立完成过的剧情目标',v.alone,v.had)+scoreRow('隔日换题仍会',v.rechecked,v.had)+scoreRow('听辨站原速听对过',v.ear,72)+
   scoreRow('口袋基础词已见',v.core.seen,v.core.n)+scoreRow('其中听懂过',v.core.heard,v.core.n)+scoreRow('优先词独立写过',v.active.written,v.active.n)+
   scoreRow('优先词隔日正确',v.active.stable,v.active.n)+scoreRow('优先词独立补过句子',v.active.applied,v.active.n)+'</div>'+
   small('剧情分母是实际练过的目标。相隔至少 20 小时，用不同例子再次独立完成，才计入隔日换题。口袋练习的优先词需曾独立写对，再看隔日记录。')+
   '<div class="rLine">'+b('ear','听辨站')+b('pack','口袋练习')+b('review','复习安排')+'</div></details>'+
   breakdown(p,unit)+
   '<details><summary>陌生卷连续达标 '+now+' / 2</summary>'+small((last?'上次限时首考估分 '+last.score+' / 100。':'')+'个人目标是连续两份新卷达到 75 分，最长连续 '+best+' 份。先用分项题找弱点，准备好了再开完整卷。')+
   '<div class="rLine">'+b('file','查看备考')+'<a href="'+sources.test+'" rel="noopener noreferrer" target="_blank">歌德官方练习 ↗</a></div></details>'+
   '<div class="rLine">'+b('back','继续剧情','light')+b('book','随身笔记')+b('pace','调难度')+'</div></div>',()=>{stop();endMic()})
}
