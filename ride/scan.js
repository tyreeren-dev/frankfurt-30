import {db,save} from '../store.js'
import {esc,icon,$,modal,toast} from '../ui.js'
import {speak,stop} from '../sound.js'
import {core,scanSet,screenWord} from './catalog.js'
import {plans} from './curriculum.js'
import {lookup} from './lookup.js'

const more=(id,txt,cls='light',extra='')=>'<button data-scan="'+id+'" class="'+cls+'" '+extra+'>'+txt+'</button>'
const hint=s=>'<p class="hint">'+s+'</p>'
const row=s=>'<div class="rLine">'+s+'</div>'
const de=s=>'<span lang="de">'+esc(s)+'</span>'
export function launch({d,p,back}){
 let day=d,active=scanSet(p,day,true).group.length>0,group=[],kept=new Set(),last
 const label=()=>active?'试着说':'看得懂'
 const show=(text,act)=>{
  modal('第 '+day+' 天 · 词汇快检','<div id="scan" class="guide2">'+text+'</div>',stop)
  const root=$('#scan')
  root.onclick=e=>{
   const b=e.target.closest('[data-scan]')
   if(!b||!root.contains(b))return
   const [a,i]=b.dataset.scan.split(':')
   if(a==='plan')return back('plan')
   if(a==='home')return back('back')
   if(a==='desk')return desk()
   if(a==='word'||a==='example'){
    const t=a==='word'?group[i].de:group[i].example
    speak(t,0,.95,b).then(ok=>{if(!ok&&b.isConnected&&!document.querySelector('.playing'))toast('可直接看对照，或再听一次。')})
    return
   }
   act(a,+i,b)
  }
 }
 const player=(k,i)=>db.mute?'':more(k+':'+i,icon('sound')+(k==='word'?'':'例句'),'tiny','aria-label="听'+(k==='word'?'单词':'例句')+' '+esc(group[i].de)+'"')
 const entry=(w,i)=>'<div class="scanPair"><div><b>'+de(w.de)+'</b><small>'+esc(w.zh)+'</small></div>'+player('word',i)+'</div>'
 function desk(){
  last=null
  const a=scanSet(p,day,true),b=scanSet(p,day,false)
  const count=core.filter(w=>p.vocab[w.id]).length
  const set=(x,n,title,desc)=>'<article class="note2"><div class="rideMeta"><b>'+title+'</b><span>见过 '+x.seen+' / '+x.n+'</span></div>'+
    hint(desc)+(x.group.length?more('start:'+n,'开始 · '+x.group.length+' 个'+icon('next'),n||!a.group.length?'primary':'light'):'<b>这一组都见过了</b>')+'</article>'
  show('<h3>'+esc(plans[day-1].goal)+'</h3>'+hint('练过的词自动跳过。先自己想，再对照答案，只留下还没把握的词。')+
    set(a,1,'试着说','看中文说德语，名词试着带上冠词。')+
    set(b,0,'看得懂',db.mute?'看德语想意思。':'看德语想意思，也能点喇叭听一遍。')+
    hint('基础词共见过 '+count+' / '+core.length+'。快检只记自评，隔日独立用对另算。')+
    '<details><summary>换一天</summary><div class="scanDays">'+plans.map((z,j)=>{
     const size=scanSet(p,j+1,true).waiting.length+scanSet(p,j+1,false).waiting.length
     return more('day:'+(j+1),'<b>'+(j+1)+'</b> '+esc(z.goal)+'<small>'+(size?'剩 '+size:'已看完')+'</small>','light','aria-pressed="'+(day===j+1)+'"')
    }).join('')+'</div></details>'+row(more('plan','我的 A1','tiny')+more('home','回到剧情','tiny')),(a,n)=>{
     if(a==='day'){day=n;desk()}
     if(a==='start'){active=!!n;begin()}
    })
 }
 function begin(){
  group=scanSet(p,day,active).group
  if(!group.length)return desk()
  kept=new Set()
  show('<div class="rideMeta">'+label()+' · '+group.length+' 个</div><h3>'+(active?'看中文，试着说出德语。':'想一想，每个词是什么意思？')+'</h3>'+
   hint(active?'能说出来就好，拿不准也可以直接翻开。名词要带冠词。':'看懂就够了，生词留到下一步。')+
   '<ol class="scanQuestions">'+group.map((w,i)=>'<li><span>'+(active?esc(w.zh):de(w.de))+'</span>'+(!active?player('word',i):'')+'</li>').join('')+'</ol>'+
   row(more('show','翻开对照','primary')+more('desk','换一组','tiny')),a=>{if(a==='show')reveal()})
 }
 function reveal(){
  show('<h3>点出刚才没想起来的词</h3>'+hint('漏了冠词、想错意思或靠猜的都可以留下。其余按自认熟悉记录。')+
   group.map((w,i)=>'<div class="scanCheck">'+entry(w,i)+more('keep:'+i,kept.has(i)?'✓ 再练':'再练','light','aria-pressed="'+kept.has(i)+'" aria-label="再练 '+esc(w.de)+'"')+'</div>').join('')+
   row(more('confirm','','primary')+more('all','全选','tiny')+more('desk','先不记','tiny'))+
   hint('选中的词约 6 小时后可复习。自认熟悉的词至少隔 48 小时，每天最多自动抽查一个。'),(a,i)=>{
    if(a==='keep'){kept.has(i)?kept.delete(i):kept.add(i);update()}
    if(a==='all'){kept=kept.size===group.length?new Set():new Set(group.keys());update()}
    if(a==='confirm'){
     const stamp=Date.now()
     const made=group.filter((w,j)=>screenWord(p,w,kept.has(j),stamp))
     last={made,stamp}
     save();complete()
    }
   })
  update()
 }
 function update(){
  const root=$('#scan')
  for(const [i,b] of Array.from(root.querySelectorAll('[data-scan^="keep:"]')).entries()){
   b.setAttribute('aria-pressed',String(kept.has(i)))
   b.textContent=kept.has(i)?'✓ 再练':'再练'
  }
  root.querySelector('[data-scan=all]').textContent=kept.size===group.length?'取消全选':'全选'
  root.querySelector('[data-scan=confirm]').textContent=kept.size?'确认 · 留 '+kept.size+' 个':'这组都熟 · 确认'
 }
 function complete(){
  const x=scanSet(p,day,active)
  const sample=[...kept].sort((a,b)=>a-b).map(i=>{
   const w=group[i]
   return '<article class="note2">'+entry(w,i)+(w.example?'<p class="scanSample">'+de(w.example)+player('example',i)+'</p>'+hint(esc(w.translation)):'')+
    (lookup(w.de)?hint(esc(lookup(w.de))):'')+'</article>'
  }).join('')
  show('<div class="rideMeta">'+label()+' · 见过 '+x.seen+' / '+x.n+'</div><h3>'+(kept.size?'留了 '+kept.size+' 个，放在句子里看':'这组先放过')+'</h3>'+
   hint('本轮已记为自评。今天可以停在这里。')+sample+
   row(more('plan','我的 A1','primary')+(x.group.length?more('next','另看 '+x.group.length+' 个'):more('desk','看当日两组'))+more('undo','撤销这组','tiny')),
   a=>{
    if(a==='next')return begin()
    if(a==='undo'&&last){
     for(const w of last.made){
      const r=p.vocab[w.id]
      if(r?.mode==='scan'&&r.last===last.stamp)delete p.vocab[w.id]
     }
     last=null;save();reveal()
    }
   })
 }
 desk()
}
