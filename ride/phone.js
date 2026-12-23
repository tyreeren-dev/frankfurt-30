import {db,save} from '../store.js'
import {planButton,modal,esc,icon,bars,$,close} from '../ui.js'
import {speak,stop,endMic,chime} from '../sound.js'
import {shuffle} from '../lingua.js'
import {session} from './play.js'
import {badges} from './model.js'
import {calls} from './calls.js'

const b=(id,label,css='light')=>'<button type="button" data-call="'+id+'" class="'+css+'">'+label+'</button>'
const row=html=>'<div class="rLine">'+html+'</div>'
const hint=html=>'<p class="hint">'+html+'</p>'
const read=(id,label)=>db.mute?'':b(id,icon('play')+label,'tiny')
const image=(scene)=>{
 const file=scene===0?'bahnhof':scene<=4?'city':'town'
 const xy=scene?((scene-1)%2*100)+'% '+(Math.floor((scene-1)%4/2)*100)+'%':'center'
 return 'background-image:url(art/'+file+'.png);background-position:'+xy+';background-size:'+(scene?'200% 200%':'cover')
}
const tag=(c,s)=>'<div class="phoneArt" style="'+image(c.scene)+'"><canvas width="84" height="84" aria-hidden="true"></canvas><div><b>'+esc(c.name)+'</b><span>'+esc(s)+'</span></div></div>'
const report=(result)=>result.heard?'原速听对':!result.ok?'已订正':result.mute?'静音读对':'借助提示'
const total=(p,c)=>c.paths.filter(z=>p.calls?.[z.id]).length

// An optional branch each chapter. Store the decisions, not text or microphone data.
export function launch({d,p,mode,back}){
 const log=p.calls??={}
 let generation=0,unit=d,c=calls[unit],controller
 function leave(){
  generation++
  controller?.back();controller=null;stop();endMic()
 }
 function stage(title,html,handler){
  modal(title,'<div class="guide2" id="phone">'+html+'</div>',leave)
  const root=$('#phone'),token=++generation
  const portrait=root.querySelector('canvas')
  if(portrait)portrait.dispatchEvent(new CustomEvent('portrait',{bubbles:true,detail:c.who}))
  root.onclick=e=>{
   const el=e.target.closest('[data-call]')
   if(!el||!root.contains(el)||generation!==token)return
   e.stopPropagation()
   const id=el.dataset.call
   if(id==='exit')return close()
   if(id==='album')return album()
   if(id==='map')return back('stage-'+unit)
   handler?.(id,el,token)
  }
  return token
 }
 function incoming(){
  const has=total(p,c)
  stage('第 '+(unit+1)+' 章 · 街坊来电',tag(c,c.topic)+
   '<h3>'+c.title+' · 想问哪件事？</h3>'+
   (db.mute?'<p lang="de">'+esc(c.opening)+'</p>':row(b('opening',icon('play')+bars+'听开场','sound')+b('read','看这句话','tiny')))+
   '<div id="greeting" class="callScript" hidden><span lang="de">'+esc(c.opening)+'</span><small>'+esc(c.zh)+'</small></div>'+
   hint('选一件就好。下一步由你用德语开口，再根据答复办事。'+(has?'做过的对话可以到来电簿里回听。':''))+
   c.paths.map((r,i)=>b('path-'+i,'<span>'+esc(r.t.goal)+'</span><small>'+(log[r.id]?'上次 · '+report(log[r.id]):'未接过')+icon('next')+'</small>','callPath')).join('')+
   row(b('exit','回到剧情','tiny')+b('album','来电簿','tiny')),
   (id,el)=>{
    if(id==='opening')return speak(c.opening,c.v,1,el)
    if(id==='read'){$('#greeting').hidden=!$('#greeting').hidden;return}
    if(id.startsWith('path-'))ask(c.paths[+id.slice(5)])
   })
  if(db.mute)$('#greeting').innerHTML='<small>'+esc(c.zh)+'</small>'
  if(db.mute)$('#greeting').hidden=false
  if(!db.mute)$('#phone [data-call="opening"]').click()
 }
 function ask(r){
  const token=stage('通话中 · '+c.title,tag(c,'你来问')+
   '<div id="callTurn" class="ride round"></div>')
  const coach=p.pace==='guide'
  controller=session({root:$('#callTurn'),day:unit*5+5,t:r.t,
    s:{key:'talk',tries:0,index:r.index,speed:coach?0:1,clue:coach,tiles:coach,built:coach,aid:coach},
    seed:unit*17+Math.floor(Math.random()*9999),step:0,count:2,practice:true,
    active:()=>token===generation&&$('#panel').open,
    finish:mark=>hear(r,mark)})
 }
 function hear(r,mark){
  const choices=shuffle(r.choices,Math.floor(Math.random()*1e6))
  let heard=false,help=db.mute,tries=0,sent=false,slow=false,opened=db.mute
  const model=['pass','model','miss'].includes(mark)
  const feedback=model?'同伴帮你问了':'问句参考'
  const token=stage('通话中 · '+c.title,tag(c,'听答复　·　2/2')+
   '<div class="callSent">'+feedback+'　<span lang="de">'+esc(r.t.answer)+'</span></div>'+
   (db.mute?hint('静音 · 读完做决定'):row(b('play',icon('play')+bars+'听答复','sound')+b('slow','慢放','tiny')+b('read','看原文','tiny')))+
   '<div class="callScript" id="callScript" lang="de"'+(db.mute?'':' hidden')+'>'+esc(r.line)+'</div>'+
   '<h3>'+esc(r.action)+'</h3><div class="callOptions">'+choices.map((q,i)=>b('do-'+i,'<span lang="de">'+esc(q)+'</span>','callChoice')).join('')+'</div>'+
   '<p id="callStatus" role="status"></p>'+row(b('help','看解法','tiny')+b('exit','先收起来','tiny')),
   (id,el)=>{
    if(sent)return
    const status=$('#callStatus')
    if(id==='play'||id==='slow'){
     const current=++tries
     if(id==='slow'){help=true;slow=true}
     status.textContent=''
     speak(r.line,c.v,id==='slow'?.76:1,el).then(ok=>{
      if(generation!==token||sent||current!==tries)return
      if(ok){heard=true;status.textContent=''}
      else status.textContent='这句话没有播完，可以重听或看原文。'
     })
     return
    }
    if(id==='read'){help=true;opened=true;$('#callScript').hidden=!$('#callScript').hidden;return}
    if(id!=='help'&&!id.startsWith('do-'))return
    const pick=id==='help'?null:choices[+id.slice(3)]
    if(pick&&!heard&&!opened){status.textContent='先听完这条答复。也可以看原文。';return}
    sent=true
    const ok=pick===r.choices[0]
    const result=log[r.id]={at:Date.now(),mark,ok,heard:ok&&heard&&!help,mute:db.mute,slow,selected:r.choices.indexOf(pick),count:(log[r.id]?.count||0)+1}
    save();summary(r,result,true);chime(ok)
   })
  if(!db.mute)$('#phone [data-call="play"]').click()
 }
 function summary(r,result,just=false){
  const wrong=result.selected>0?r.choices[result.selected]:''
  const title=just?(result.ok?'办好了':'一起核对'):'来电簿'
  const score=badges[result.mark]+' · '+report(result)
  const cues=read('mine','听问句')+read('key','听关键处')+read('theirs','听完整答复')
  stage(title+' · '+c.title,
   '<div class="callReceipt">'+tag(c,c.prize)+'<div class="receiptRow"><span>'+esc(r.action)+'</span><b lang="de">'+esc(r.choices[0])+'</b></div></div>'+
   hint(esc(score)+(wrong?'　你选了 '+esc(wrong):''))+
   '<article class="note2"><small>一种问法</small><strong lang="de">'+esc(r.t.answer)+'</strong><p lang="de" class="heardClue">'+esc(r.before)+'<mark>'+esc(r.key)+'</mark>'+esc(r.after)+'</p>'+
   '<small>'+esc(r.translation)+'</small><p>'+esc(r.why)+'</p>'+(cues?row(cues):'')+'</article>'+
   row(planButton(p)+b('exit','继续剧情',p.minutes?'light':'primary')+b('album','来电簿')+b('map','本章行程','tiny'))+
   hint('已记到通勤包里的来电簿。复听不会改动结果。自评和听力记录分开保存，来电不占用模考。'),
   (id,el)=>{
    if(id==='mine')return speak(r.t.answer,0,.95,el)
    if(id==='key')return speak(r.key,c.v,.9,el)
    if(id==='theirs')return speak(r.line,c.v,1,el)
   })
 }
 function album(){
  const n=calls.filter(c=>total(p,c)).length
  stage('来电簿 · '+n+' / 6 章',hint('每章两种问法，挑一条就能完成来电。想听另一条答复时，再给对方打电话。')+
    calls.map((rowItem,i)=>{
     const done=rowItem.paths.filter(r=>log[r.id])
     return '<article class="note2">'+b('visit-'+i,'<b>'+String(i+1).padStart(2,'0')+'　'+rowItem.title+'</b><span>'+rowItem.name+icon('next')+'</span>','albumRow')+
      (done.length?row(done.map(r=>b('show-'+r.id,icon('book')+esc(r.t.goal),'tiny')).join('')):'')+'</article>'
    }).join('')+row(b('exit','回到剧情','primary')),
    id=>{
     const [action,i,j]=id.split('-')
     unit=+i;c=calls[unit]
     if(action==='visit')return incoming()
     if(action==='show')return summary(c.paths[+j],log[i+'-'+j])
    })
 }
 if(mode==='album')album()
 else incoming()
}
