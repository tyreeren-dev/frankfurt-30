import {db,save} from '../store.js'
import {planButton,esc,icon,bars,$,modal,close} from '../ui.js'
import {speak,stop,chime,recorder,endMic} from '../sound.js'
import {shuffle} from '../lingua.js'
import {letters,topics,pairs} from './phonics.js'
const b=(k,txt,css='light',disabled=false)=>'<button type="button" data-ear="'+k+'" class="'+css+'" '+(disabled?'disabled':'')+'>'+txt+'</button>'
const row=s=>'<div class="rLine">'+s+'</div>'
const small=s=>'<p class="hint">'+s+'</p>'
const card=s=>'<article class="note2">'+s+'</article>'
const tag=s=>'<div class="rideMeta"><span>'+s+'</span></div>'
const text=(t)=>'<p class="earDe" lang="de">'+esc(t)+'</p>'
const today=20*3600000
const stamp=ms=>ms===0?'':new Date(ms).toLocaleDateString('zh-CN',{month:'numeric',day:'numeric'})
export function launch({d,mode,p,back}){
 const progress=p.earGym??={book:{},history:[]}
 let generation=0,group=0,items=[],hard=false,current,custom=false,index=0,own
 const stats=id=>progress.book[id]
 const eligible=x=>custom||!stats(x.id)||stats(x.id).due<=Date.now()
 function screen(title,html,click){
  modal(title,'<div class="guide2" id="ear">'+html+'</div>',()=>{generation++;stop();endMic()})
  const root=$('#ear'),turn=++generation
  root.onclick=e=>{
   const button=e.target.closest('[data-ear]')
   if(!button||!root.contains(button))return
   e.stopPropagation()
   const id=button.dataset.ear
   if(id==='exit')return close()
   if(id==='desk')return landing()
   if(id==='tips')return alphabet(index)
   if(id==='manual')return back('note-'+d)
   click?.(id,button,turn)
  }
 }
 function landing(){
  custom=false
  const all=Object.values(progress.book),seen=all.length,clean=all.filter(x=>x.heard).length
  const menu=topics.map(([title,de],group)=>{
   const list=pairs(group),c=list.filter(x=>stats(x.id)).length,n=list.filter(eligible).length
   const late=list.filter(x=>stats(x.id)?.result==='miss').length
   return b((n?'run:':'repeat:')+group,'<b>'+String(group+1).padStart(2,'0')+'</b><div>'+esc(title)+'<small>'+esc(de)+' · 见过 '+c+'/12'+(late?' · 待练 '+late:'')+'</small></div><span>'+(n?'练 '+Math.min(n,3)+' 次':'自选复练')+'</span>','mapStop')
  }).join('')
  screen('听辨站 · 一次只练一处',tag('6 个场合 · 见过 '+seen+'/72 · 原速听对过 '+clean)+
   '<h3>两个答案只差一点，先听哪儿？</h3>'+
   small(db.mute?'静音中，比较文字里的区别。要练声音，请在主界面打开声音。':'每轮至多三条。听对就直接换有干扰的说法，听错先拆解原因，下一条会换内容。')+
   row(b('tips','字母与拼名','primary')+b('manual','回到随身笔记','tiny'))+
   '<div class="mapList">'+menu+'</div>'+
   small('当天刚做过的题会让开。看过原文、慢放或答错后，约六小时再练。原速听对后至少隔一天，静音练习另记。')+
   row(b('exit','继续剧情','tiny')),id=>{
    const [key,n]=id.split(':')
    group=+n;custom=key==='repeat';items=[]
    hard=(progress.history.filter(z=>z.group===group).at(-1)?.result==='clean'||p.pace==='rush')&&p.pace!=='guide'
    next()
   })
 }
 function next(){
  if(items.length>=3)return summary()
  const candidates=pairs(group).filter(x=>eligible(x)&&!items.some(y=>y.id===x.id))
  if(!candidates.length)return summary()
  const seed=Math.floor(Math.random()*1e6)
  const rank=x=>(x.hard!==hard?100:0)+(stats(x.id)?stats(x.id).result==='miss'?-10:10:0)
  current=shuffle(candidates,seed).sort((a,b)=>rank(a)-rank(b))[0]
  const q=current,choices=shuffle([q.answer,q.other],seed+33)
  let assisted=db.mute,played=0,busy=0
  const controls=db.mute?text(q.line):row(b('listen',icon('play')+bars+'听德语','sound')+b('slow','慢放','tiny')+b('line','看原文','tiny'))
  const maximum=Math.min(items.length+candidates.length,3)
  screen(topics[group][0]+' · '+(items.length+1)+' / '+maximum,
    tag((q.hard?'加一点干扰':'听准细节')+'　·　'+topics[group][1])+'<h3>'+esc(q.goal)+'</h3>'+controls+
    '<div id="earLine"></div><div class="earChoices">'+choices.map((x,i)=>b('choice:'+i,'<span lang="de">'+esc(x)+'</span>')).join('')+'</div>'+
    '<div role="status" id="earStatus"></div>'+row(b('tip','先给技巧','tiny')+b('skip','看答案','tiny')+b('desk','收工','tiny')),
    (id,button,turn)=>{
     const msg=t=>{if(generation===turn)$('#earStatus').textContent=t}
     if(id==='line'){assisted=true;$('#earLine').innerHTML=text(q.line);return}
     if(id==='tip'){assisted=true;msg(topics[group][2]);return}
     if(id==='listen'||id==='slow'){
      const ticket=++busy
      const gentle=id==='slow'
      if(gentle)assisted=true
      msg('播放中…')
      speak(q.line,q.v,gentle?.78:1,button).then(ok=>{
       if(turn!==generation||ticket!==busy)return
       if(ok)played++
       msg(ok?(gentle?'慢放完成':'听完了。想好再选。'):'声音没有播完，可以重听或打开原文。')
      });return
     }
     if(id.startsWith('choice:')||id==='skip'){
      if(!played&&!$('#earLine').textContent&&!db.mute&&id!=='skip')return msg('先完整听一遍，或者点原文。')
      const answer=id==='skip'?'':choices[+id.split(':')[1]]
      const ok=answer===q.answer
      const result=id==='skip'?'seen':!ok?'miss':assisted?'guided':'clean'
      const old=stats(q.id),now=Date.now()
      const prior=old?.proof||0
      const promote=result==='clean'&&(!prior||now-prior>=today)
      const stage=promote?Math.min(4,(old?.level||0)+1):result==='miss'?0:old?.level||0
      const repeat=promote?[1,3,7,14][stage-1]*24:6
      const record=progress.book[q.id]={id:q.id,group,result,at:now,heard:result==='clean'||!!old?.heard,
        proof:promote?now:result==='miss'?0:prior,level:stage,
        due:result==='clean'&&!promote&&old.due>now?old.due:now+repeat*3600000}
      progress.history.push(record);progress.history=progress.history.slice(-72)
      items.push(record)
      hard=result==='clean'&&p.pace!=='guide'
      save();feedback(q,answer,result)
     }
    })
  if(!db.mute)$('#ear [data-ear=listen]').click()
 }
 function feedback(q,answer,result){
  const last=items.length===3||!pairs(group).some(x=>eligible(x)&&!items.some(y=>y.id===x.id))
  const message=({miss:'差在这里',guided:'有帮助 · 答对了',clean:'原速听懂',seen:'先看示范'})[result]
  screen(topics[group][0],tag(message)+'<h3>'+esc(q.goal)+'</h3>'+
    card('<div class="earPair"><strong>'+esc(q.answer)+'</strong><span>'+(answer&&answer!==q.answer?'你选了 ':'对照 ')+esc(q.other)+'</span></div>'+
    text(q.line)+small(esc(q.why)))+
    (db.mute?'':row(b('again',icon('play')+'再听原句','sound')+b('imitate','录音跟读')+b('own','听自己','tiny',true)))+
    '<div id="earStatus" role="status"></div>'+
    row(b('next',last?'本轮结束':'换个说法'+icon('next'),'primary')+b('desk','换个场合','tiny')),
    (id,el,turn)=>{
     if(id==='again')return speak(q.line,q.v,1,el)
     if(id==='imitate')return practice(el,turn)
     if(id==='own'&&own)return speak(own,0,1,el)
     if(id==='next')return next()
    })
  if(result==='miss'||result==='clean')chime(result==='clean')
 }
 function summary(){
  const right=items.filter(o=>o.result==='clean').length
  const next=pairs(group).filter(eligible).filter(x=>!items.some(y=>y.id===x.id))
  screen('听到这里就好',tag('完成 '+items.length+' 条　·　原速听懂 '+right+' 条')+
   '<h3>'+esc(topics[group][0])+'</h3>'+
   items.map(z=>{
    const a=pairs(z.group).find(x=>x.id===z.id)
    return card('<b>'+esc(a.goal)+'　'+esc(a.answer)+'</b>'+small(esc(a.why)))
   }).join('')+
   small(next.length?'想换个场合，可以再选一组。完成过的条目会先放到以后。':'这组暂时练完。下次可以在 '+stamp(Math.min(...items.map(s=>s.due)))+' 再听。')+
   row(planButton(p)+b('exit','继续剧情',p.minutes?'light':'primary')+b('desk','看其他场合')),()=>{})
 }
 function practice(el,turn){
  const replay=$('#ear [data-ear=own]')
  const status=$('#earStatus')
  const message=s=>{if(turn===generation)status.textContent=s}
  if(!replay)return
  own=null;replay.disabled=true
  recorder(el,u=>{
   if(generation!==turn)return
   own=u;replay.disabled=false;message('回听自己。核对漏读的音或数字，再试整句。')
  },message)
 }
 function alphabet(i){
  index=i
  const entry=letters[i]
  const play=()=>db.mute?'':row(b('single',icon('play')+'听字母','sound')+b('sample','听例词')+b('imitate','跟读','tiny')+b('own','听自己','tiny',true))
  screen('字母与拼名',tag('口试 · 先说名字，再逐个拼')+
    card('<div class="earLetter" lang="de"><b>'+entry.letter+'</b><span>'+esc(entry.word)+'</span></div>'+play()+'<div id="earStatus" role="status"></div>')+
    '<div class="alphabet">'+letters.map((x,j)=>b('letter:'+j,x.letter,j===i?'primary':'light')).join('')+'</div>'+
    small('先重点听 E / I，V / W，J / Y 和 U / Ü。字母名和单词里的读音会有区别。遇到双写可以拼两次。这里的例词只用于记忆。')+
    row(b('names','听三个名字','primary')+b('desk','听辨站')+b('exit','继续游戏','tiny')),
    (id,el,turn)=>{
     if(id.startsWith('letter:')){alphabet(+id.slice(7));if(!db.mute)$('#ear [data-ear=single]').click();return}
     if(id==='single'||id==='sample')return speak(id==='single'?entry.say:entry.line,0,.96,el)
     if(id==='imitate')return practice(el,turn)
     if(id==='own'&&own)return speak(own,0,1,el)
     if(id==='names'){group=0;custom=!pairs(0).some(eligible);items=[];hard=false;return next()}
    })
 }
 if(mode==='abc')alphabet(0)
 else if(typeof mode==='string'&&mode.startsWith('ear:')){
  group=Number(mode.split(':')[1])
  hard=(progress.history.filter(z=>z.group===group).at(-1)?.result==='clean'||p.pace==='rush')&&p.pace!=='guide'
  if(pairs(group).some(eligible))next();else landing()
 }else landing()
}
