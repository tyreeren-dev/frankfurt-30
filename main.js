import {connect} from './ride/app.js'
import {born,setup,queue} from './ride/model.js'
import {guided,warming,lessonCard,introduction,guidedPanel,coachCash} from './coach.js'
import {home} from './home.js'
import {$,esc,icon,button as b,ga,money,bars,modal,close,toast,norm,shuffle} from './ui.js'
import {world,face} from './world.js'
import {speak,stop,chime,silence,recorder,endMic} from './sound.js'
import {db,save,start,settings,mistake} from './store.js'
import {station} from './journey.js'
import {tracks,route} from './station.js'
import {library,review} from './study.js'
import {calendar,lesson,exam,extra} from './course.js'
window.__GA_READY__=false
const locale=await fetch('./i18n/zh-CN.json').then(r=>r.json()).catch(()=>null)
if(locale)document.title=locale.title+' · Frankfurt am Main'
function instructions(){
 if(g.road)return ride.open('instructions')
 stop();endMic()
 modal('在法兰克福的第一天', ['guide','goal','hearing','speaking','feedback','wait'].map((k,i)=>'<div class="card"><b>'+['走动','赶车','听力','口语','复习','时间'][i]+'</b><p>'+esc(locale?.[k])+'</p></div>').join('')+'<p class="hint">点标题或按 Esc 可以随时打开说明。点击背包可以布置自己的家。</p>')
}
const heading=$('h1')
heading.title='玩法说明'
heading.tabIndex=0
heading.className='helpTitle'
heading.onclick=instructions
heading.onkeydown=e=>{if(e.key==='Enter')instructions()}
document.addEventListener('keydown',e=>{
 if(e.repeat||e.isComposing)return
 if($('#panel').open&&e.key==='Tab'){
  const focus=[...$('#panel').querySelectorAll('button:not(:disabled),input:not(:disabled),textarea,select,summary,a[href],[tabindex="0"]')].filter(el=>el.getClientRects().length)
  const first=focus[0],last=focus.at(-1)
  if(first&&last){
   const here=document.activeElement
   if(e.shiftKey&&(here===first||!$('#panel').contains(here))){e.preventDefault();last.focus();return}
   if(!e.shiftKey&&(here===last||!$('#panel').contains(here))){e.preventDefault();first.focus();return}
  }
 }
 if(g.road&&!e.altKey&&!e.metaKey&&!e.ctrlKey){
  const key=e.key.toLowerCase()
  if($('#panel').open){
   if(document.documentElement.dataset.gaState==='paused'&&(key==='escape'||key==='r')){
    e.preventDefault()
    $('#panel [data-ga-ui='+(key==='r'?'reset':'resume')+']')?.click()
   }
   return
  }
  if(key==='enter'&&document.activeElement===document.body&&document.documentElement.dataset.gaState==='ready'){
   e.preventDefault()
   const start=$('#dock [data-ga-ui=start]')
   start?.focus({preventScroll:true})
   start?.click()
   return
  }
  if(key==='escape'&&g.done==='playing'){
   e.preventDefault()
   // WebKit can strand Tab on the body after a dialog without a focus origin.
   if(document.activeElement===document.body)$('#dock button:not(:disabled)')?.focus({preventScroll:true})
   ride.open('pause')
   return
  }
 }
 if(e.key==='Escape'&&!$('#panel').open){e.preventDefault();instructions()}
})
let g=db.game,info,script=false,translation=false,error='',draft=g.draft||'',selfUrl='',attempted=false,explore=false,token=0
const pad=n=>String(n).padStart(2,'0')
const ride=connect({get:()=>g,render,next:startDay,begin:start})
g=db.game=ride.initial(g)
const data=()=>g.road?ride.digest(g):g.day===1?station(g):lesson(g)
const navItems=locale?Object.entries(locale.nav):[['day','行程'],['book','手册'],['review','复习'],['file','模考'],['sound','声音'],['save','存档']]
const micLabel=icon('mic')+'录音'
const view=()=>script||db.mute
const uiAction=(action,label,x,y,active=false)=>'<button data-act="'+action+'" style="left:'+x+'%;top:'+y+'%" class="'+(active?'active':'')+'">'+label+'</button>'
function clockMinutes(t){return +t.slice(0,2)*60+Number(t.slice(-2))}
function clockText(t){return pad(Math.floor(t/60)%24)+':'+pad(t%60)}
function currentTime(){
 if(!info.r)return info.time
 const t=clockMinutes(info.time)+5*(g.waits||0)
 if(g.done==='won')return clockText(clockMinutes(info.r.time)+info.r.delay)
 return clockText(t)
}
function chrome(){
 $('#chapter')?.remove()
 if(g.road)$('#nav').insertAdjacentHTML('beforebegin',ride.chapter(g))
 $('#nav').innerHTML=navItems.map(([k,label])=>'<button title="'+(k==='sound'?(db.mute?'取消静音':'静音'):label)+'" aria-label="'+(k==='sound'?(db.mute?'取消静音':'静音'):label)+'" data-act="'+k+'">'+icon(k==='sound'&&db.mute?'mute':k)+(k==='sound'?'':'<span>'+label+'</span>')+'</button>').join('')
 if(g.road){
 const n=queue(setup(db)).length
 if(n)$('#nav [data-act=review]').insertAdjacentHTML('beforeend','<sup>'+n+'</sup>')
 }else $('#nav').insertAdjacentHTML('afterbegin',b('r:road','新主线','roadSwitch'))
 $('#hud').innerHTML='<div class="tag"><b>TAG '+pad(g.day)+'</b><i></i><div>'+info.location+'<small>'+info.place+'</small></div></div><button class="cash" data-act="bag" aria-label="打开背包"><span class="clock">'+icon('sun')+currentTime()+'</span><i></i>'+icon('bag')+money(2000-(!g.road&&g.day===1&&g.step>=4?info.r.price:0)-(g.coffee?230:0)-(g.spent||0))+'</button>'
 if(g.road){
  const short=['','中央车站','报到日','面包店','采购','找房','看房','搬家','新邻居','银行','寄包裹','网络','换车','看诊','药房','午饭','试衣间','会议室','休假单','德语课','放学','找小狗','天气','邀请','电影','找背包','周末','酒店','来访','面谈','市民节'][g.day]
  const loc=$('#hud .tag>div')
  loc.firstChild.remove()
  loc.insertAdjacentHTML('afterbegin','<span class="longPlace">'+esc(info.location)+'</span><span class="shortPlace">'+esc(short)+'</span>')
 }
 if(g.road&&g.done==='playing'){
  const day=$('#hud .tag b')
  day.outerHTML='<button class="waitTime" data-ga-action="wait" title="在原地等一分钟 · 不影响练习" aria-label="等一分钟"><b>TAG '+pad(g.day)+'</b><span class="watchTime">'+currentTime()+'</span></button>'
  $('#hud .cash .clock').remove()
  $('#hud .cash i')?.remove()
 }
 if(g.road&&g.done==='playing')$('#hud .tag').insertAdjacentHTML('beforeend','<button type="button" class="pause2" data-act="r:pause" data-ga-ui="pause" aria-label="暂停练习" title="暂停练习 · Esc"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="4" width="5" height="16" rx="1"/><rect x="14" y="4" width="5" height="16" rx="1"/></svg></button>')
 $('#spots').innerHTML=g.road?ride.points(g):g.done!=='playing'?'':g.day===1?(g.step===5?tracks.map((n,i)=>uiAction('track-'+n,'Gleis '+n,19+i*31,45)).join(''):uiAction('counter',icon('ticket')+' 售票窗',15,45,g.step===0)+uiAction('service',icon('info')+' 问讯',72,50,g.step===6)+uiAction('train',icon('train')+' 上车',91,43,g.step===8)):(info.spots||'')
}
function voice(){
 if(!info.de)return ''
 return '<div class="voice">'+(!db.mute?b('play',icon('play')+bars+(g.heard?'重听':'播放'),'sound')+b('slow','0.75×','tiny')+b('script',icon('cc')+(script?'收起':'原文'),'tiny'):'')+b('zh',translation?'收起中文':'中文','tiny')+'</div>'
}
function text(){
 return view()||translation?'<div class="script"><span lang="de">'+esc(info.de)+'</span>'+(translation?'<small>'+esc(info.zh)+'</small>':'')+'</div>':''
}
const endButton=label=>ga('go',label+icon('next')).replace('<button','<button data-ga-prompt="go"')
function task(){
 const d=info
 if(d.answer){
 let parts=shuffle(d.parts||d.answer.replace(/[,.!?]/g,'').split(' '),g.seed+g.step)
 return '<div class="build"><input aria-label="德语回答" id="line" lang="de" autocomplete="off" spellcheck="false" maxlength="160" placeholder="'+(db.speakFirst?'先开口，再输入德语':'输入德语，或点下方词块')+'" value="'+esc(draft)+'">'+b('undo','撤回','tiny')+ga('submit','说完了'+icon('next'))+'</div><div class="task" id="wordTiles"'+(db.speakFirst?' hidden':'')+'>'+parts.map((p,i)=>ga('part-'+i,esc(p),'chip')).join('')+'</div><div class="row">'+(db.mute?'':b('mic',micLabel,'tiny'))+b('sample','看示范','tiny')+b('tip','提示','tiny')+'<button class="tiny speak-first" data-act="tiles" aria-controls="wordTiles" aria-pressed="'+!!db.speakFirst+'">'+(db.speakFirst?'显示词块':'收起词块')+'</button>'+(g.day===1&&g.step===1?b('msg','重听 Lea','tiny'):'')+'</div><div id="self"></div>'
 }
 if(d.type==='pay')return '<div class="coins">'+[500,200,100,50,20,10].map(n=>ga('coin-'+n,n>=100?n/100+' €':n+' ct',n===500?'bill':'')).join('')+ga('clear','收回','tiny')+ga('pay','付 '+money(g.coins))+'</div>'
 if(d.type==='board')return '<div class="depart">'+d.trains.map((a,i)=>ga('train-'+i,'<span>'+a.time+'</span> '+a.city+' · Gl. '+a.track,'')).join('')+'</div>'+b('msg','重听 Lea','tiny')
 if(d.type==='track')return '<div class="row task">'+tracks.map(n=>ga('track-'+n,'Gleis '+n,'light')).join('')+b('tip','听力提示','tiny')+'</div>'
 return d.custom||''
}
function renderGuidance(d){
 const warm=warming(g), card=lessonCard(g,info)
 if(warm){
  $('#spots').innerHTML=uiAction('hearSample',icon((g.warm||0)===1?'clock':'train')+' '+esc(card.sign),67,46)
 }
 d.innerHTML='<div class="portrait"><canvas width="42" height="42"></canvas><b>'+esc(warm?'Lea':info.name)+'</b></div><div class="story">'+
  (warm?introduction(g,card,info.r,db.mute):guidedPanel(g,card,info,db.mute,task))+'</div>'
 face(warm?1:info.who)
 if(!warm&&info.type==='pay')coachCash(g,info,d)
}
function render(){
 const oldFocus=document.activeElement
 const refocus=oldFocus?.matches(':focus-visible')&&oldFocus.closest('#stage,#nav')
 ride.destroy()
 info=data();document.documentElement.dataset.gaState=g.done==='playing'?'playing':'ended';g.scene=info.scene;g.person=info.person
 chrome()
 const n=info.length,won=g.done==='won',lost=g.done==='lost',d=$('#dock')
 if(g.road){
  ride.show(g)
  if(refocus)($('#dock [data-ga-action]')||$('#dock button'))?.focus({preventScroll:true})
  return
 }
 let headline=won?(info.r?'你坐上了去 '+info.r.city+' 的车！Lea 会在车站入口等你。':info.end):lost?(g.timedOut?'列车开走了，下次留点时间给自己。':'站台不对，列车已经开走了。'):info.title
 const actions=won?b('home','布置新家','light')+b('daily','今日手册','light')+(g.day<30?b('nextDay','第 '+(g.day+1)+' 天 '+icon('next')):b('file','参加模考'))+b('retry','再玩一次','tiny'):lost?b('retry','重新出发')+b('review','复习失误','light'):voice()+(info.go?endButton(info.go):'')
 d.classList.toggle('guided',guided(g))
 d.classList.toggle('warmup',warming(g))
 d.classList.toggle('atWindow',guided(g)&&!warming(g)&&g.step<=3)
 if(guided(g))renderGuidance(d)
 else {
 d.innerHTML='<div class="portrait"><canvas width="42" height="42"></canvas><b>'+esc(info.name)+'</b></div><div class="story"><div class="meta"><span>'+icon(won?'ticket':'mail')+(won?'获得纪念章 · '+info.reward:lost?'错过列车':info.tag)+'</span><div class="ticks">'+Array.from({length:n},(_,i)=>'<i class="'+(i<=g.step?'on':'')+'"></i>').join('')+' '+(g.step+1)+'/'+n+'</div></div><h2 data-ga-goal'+(g.step===0&&g.day===1?' data-ga-copy="subtitle"':'')+'>'+headline+'</h2>'+(won?'<p class="hint">本次失误 '+g.errors+' 次 · 使用提示 '+g.assists+' 次 · '+(g.spoken||0)+' 次录音自评</p>':lost?'<p class="err" data-ga-cause>'+(g.timedOut?'原定 '+info.r.time+' 发车。请留意时间，先办完乘车手续。':'你去了 '+g.wrong+' 站台。'+esc(info.zh)+' 这句已放进复习本。')+'</p>':text())+'<div class="actions">'+actions+'</div>'+(!won&&!lost?task():'')+'<div class="err" role="status">'+esc(error)+'</div><div id="aid"></div></div>'
 if(g.step===1&&g.done==='playing')d.querySelector('.meta span').dataset.gaConfirmed='go'
 face(won&&g.day===1?1:info.who);d.scrollTop=0
 if(g.day===1&&g.step===0&&g.done==='playing'){
 const hint=document.createElement('button');hint.className='tiny';hint.dataset.act='instructions';hint.innerHTML=icon('info')+'玩法'
 $('.voice').append(hint)
 }
 if($('#line')){$('#line').oninput=e=>{g.draft=draft=e.target.value;save()};$('#line').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)act('submit')}}
 if(g.day===1&&g.done==='playing'){
  d.querySelector('.ticks').innerHTML=b('easy','带我练','tiny modeSwitch')
 }
 }
 d.scrollTop=0
 if(refocus){
 const selector=oldFocus.dataset.gaAction?'[data-ga-action="'+oldFocus.dataset.gaAction+'"]':oldFocus.dataset.act?'[data-act="'+oldFocus.dataset.act+'"]':null
 const target=(selector&&$(selector))||$('#line')||$('#dock [data-ga-action]')||$('#dock button')
 target?.focus({preventScroll:true})
 }
}
function transition(){endMic();stop();draft=g.draft='';script=translation=false;error='';selfUrl='';attempted=false;g.heard=0;token++;render();save()}
function checkDeadline(){
 if(guided(g)||g.day!==1||g.done!=='playing'||!g.waits)return
 const d=station(g)
 if(clockMinutes(d.time)+g.waits*5>=clockMinutes(d.r.time)+d.r.delay){g.done='lost';g.timedOut=true;g.errors++;mistake(d.r.msg,d.msg.zh,'听出城市和时刻。')}
}
function advance(){
 g.linked=0
 const win=g.step+1>=info.length
 if(win){
 g.done='won';g.x=g.day===1?.91:.59;g.y=.765;db.done[g.day]={errors:g.errors,assists:g.assists,seed:g.seed};if(!db.bag.includes(info.reward))db.bag.push(info.reward)
 }else{if(info.price)g.spent=g.day===1?0:info.price;g.step++;g.coins=0;g.x=data().x||.45;g.y=.80}
 checkDeadline();transition()
 if(!win&&info.de&&!db.mute){
  if(guided(g)&&g.step===5)hearCard('hearSample',$('#dock [data-act="hearSample"]'))
  else play(guided(g)?.87:1)
 }else chime()
}
function bad(reason,review=info){
 if(guided(g)){
  const e=$('#dock .err')
  if(e)e.textContent=reason
  else toast(reason)
  return
 }
 g.errors++;error=reason
 if(review.de||review.answer)mistake(review.answer||review.de,review.answer?(g.day===1&&g.step===1?'买一张去 '+info.r.city+' 的票。':g.day===1&&g.step===7?review.zh+' 请告知同事。':review.title):review.zh,review.tip||info.tip,review.answer?0:review.v)
 save();$('.story .err').textContent=error;chime(false);$('#dock').scrollTop=$('#dock').scrollHeight
}
async function play(rate){
 let turn=token
 if(!db.mute){g.heard++;save()
 const ok=await speak(info.de,info.v,rate,$('#dock [data-act=play]'))
 if(turn!==token)return
 if(ok){let e=$('#dock [data-act=play]');if(e&&!guided(g))e.innerHTML=icon('play')+bars+'重听'}
 else if(!db.mute&&!$('#panel').open&&!document.querySelector('.playing')&&!script&&!selfUrl){toast('声音未能播放时可点「原文」查看字幕。')}
 }}
function tooltip(sample=false){
 g.assists++;save()
 $('#aid').innerHTML='<div class="script">'+(sample?esc(info.answer)+' '+(db.mute?'':b('example',icon('sound')+'听示范','tiny')):'')+'<small>'+esc(info.tip)+'</small></div>'
 $('#dock').scrollTop=$('#dock').scrollHeight
}
function redrawPractice(){
 token++;stop();endMic();selfUrl='';attempted=false;error='';script=translation=false
 render();save()
}
function hearCard(id,el){
 const c=lessonCard(g,info)
 const text=id==='hearSample'?c.sample:c.pieces?.[Number(id.split('-')[1])]?.[0]
 if(!text)return
 if(db.mute)return toast(text)
 const before=++token
 speak(text,0,(g.warm===3&&warming(g))?.85:.9,el).then(ok=>{
  if(!ok&&before===token&&el?.isConnected&&!$('#panel').open&&!document.querySelector('.playing'))toast('可以跟着屏幕上的德语练习。')
 })
}
function practiceMic(el){
 recorder(el,url=>{
  selfUrl=url;attempted=false
  $('#self').innerHTML='<div class="coachTools">'+b('mine',icon('play')+'回听自己','light')+b('hearSample','再听示范','tiny')+'</div>'
  $('#dock').scrollTop=$('#dock').scrollHeight
 },toast)
}
function practiceStep(id){
 if(id==='wait'){toast('跟练时不用赶时间。');return true}
 if(warming(g)){
  if(id==='go'){
   g.warm=(g.warm||0)+1
   if(g.warm===4&&!g.step)advance()
   else{
    redrawPractice()
    if(!db.mute&&g.warm<3)hearCard('hearSample',$('#dock [data-act="hearSample"]'))
   }
  }
  return true
 }
 const c=lessonCard(g,info)
 if(id.startsWith('link-')&&c.pieces){
  const n=Number(id.slice(5))
  if(n===(g.linked||0)){
   g.linked=n+1
   const words=$('#dock .examples')
   const ready=g.linked===c.pieces.length
   words.children[n].className='chunk used'
   if(ready){
    $('#dock .coachTools').insertAdjacentHTML('beforeend',ga('submit',c.next+icon('next')))
    $('#dock .sentence').innerHTML='<b lang="de">'+esc(c.sample)+'</b>　'+esc(c.gloss)
   }else words.children[n+1].className='chunk lit'
   $('#dock .err').textContent=''
   if(words.children[n].matches(':focus-visible'))(words.children[n+1]||$('#dock [data-ga-action=submit]')).focus()
   save()
  }else if(n>(g.linked||0))bad('先点亮起的词块。')
  if(!db.mute)hearCard('hear-'+n,$('#dock [data-ga-action="link-'+n+'"]'))
  return true
 }
 if(id==='submit'&&c.pieces){
  if(g.linked===c.pieces.length)advance()
  else bad('按顺序点亮这句话。')
  return true
 }
 if(info.type==='track'&&id.startsWith('track-')&&id!=='track-'+info.track){
  bad('还有时间。sondern 后面是新站台，去 Gleis '+info.track+'。')
  return true
 }
 return false
}
function act(id){
 if(g.road)return ride.action(id)
 if(g.done!=='playing')return
 g.turn++
 if(guided(g)&&practiceStep(id))return
 if(id==='wait'){
 if(info.r){g.waits=(g.waits||0)+1;checkDeadline();render();if(!g.timedOut)toast('等了 5 分钟 · '+currentTime())}
 save();return}
 if(id==='go'&&info.go){advance();return}
 let [k,x]=id.split('-'),n=+x
 if(k==='part'&&info.answer){
 const p=shuffle(info.parts||info.answer.replace(/[,.!?]/g,'').split(' '),g.seed+g.step)[n];if(!p)return
 draft=(draft+' '+p).trim().slice(0,160);g.draft=draft;save();$('#line').value=draft;$('#line').scrollLeft=$('#line').scrollWidth;return
 }
 if(id==='submit'&&info.answer){
 if(!draft.trim())return toast('先组一句德语，或录音后回听自评。')
 if(info.accept?info.accept(norm(draft)):norm(draft)===norm(info.answer))advance()
 else bad(info.tip+'　若你的说法不同，可点「看示范」对照，再用词块或录音自评。')
 return
 }
 if(info.type==='pay'){
 if(k==='coin'&&[500,200,100,50,20,10].includes(n)){g.coins+=n;if(g.coins>2000)g.coins-=n}
 else if(id==='clear')g.coins=0
 else if(id==='pay')return g.coins===info.price?advance():bad((g.coins>info.price?'给多了。':'还差一点。')+info.tip)
 error='';save();$('[data-ga-action=pay]').textContent='付 '+money(g.coins);$('.story .err').textContent='';if(guided(g))coachCash(g,info,$('#dock'));return
 }
 if(k==='train'&&info.trains?.[n]){
 if(info.trains[n].ok)advance();else bad(guided(g)?'再找找 '+info.r.time+' 开往 '+info.r.city+' 的那一行。':'这趟车的城市或出发时刻对不上。请重听留言。',info.review);return}
 if(k==='track'&&info.type==='track'&&tracks.includes(n)){
 if(n===info.track)advance();else{g.wrong=n;g.x=.19+tracks.indexOf(n)*.31;g.done='lost';bad(info.tip);transition()}return
 }
 if(info.respond){error='';let r=info.respond(id,g);if(r===true)advance();else if(typeof r==='string')bad(r);else{let pos=$('#dock').scrollTop;render();$('#dock').scrollTop=pos;save()}}
}
function startDay(day,seed,resume=false,modern=!!g.road){
 if(!Number.isInteger(day)||day<1||day>30)return
 stop();close()
 g=db.game=ride.unpack(g,day,seed,resume,modern)
 const restored=g.draft||''
 endMic();draft=restored;script=translation=false;error='';selfUrl='';attempted=false;token++
 render();save();window.scrollTo(0,0)
}
function msg(){
 const m=info.msg;modal('Lea · 08:00','<div class="row">'+(db.mute?'':b('listenMsg',icon('play')+'重听留言','sound'))+b('readMsg','查看原文','light')+'</div><div id="mp"></div>',stop)
 const read=()=>$('#mp').innerHTML='<div class="script">'+esc(m.de)+'<small>'+esc(m.zh)+'</small></div>'
 if(!db.mute){$('[data-act=listenMsg]').onclick=()=>speak(m.de,0,1,$('[data-act=listenMsg]'));$('[data-act=listenMsg]').click()}else read()
 $('[data-act=readMsg]').onclick=read
}
function pocket(){
 modal('通勤包',b('home','我的家 · 布置与收藏')+'<h3>'+currentTime()+' · 今天的零用钱 · '+$('.cash').lastChild.textContent+'</h3>'+(g.day===1&&g.step>=4?'<div class="ticket">FRANKFURT HBF → '+info.r.city.toUpperCase()+'<br>Einzelfahrt · '+money(info.r.price)+'</div>':'')+(g.day===1?b('msg','Lea 的语音消息','light'):'')+'<h3>纪念章 · '+db.bag.length+' / 30</h3>'+(db.bag.map(w=>'<div class="ticket">'+esc(w)+'</div>').join('')||'完成今天的任务，收下第一枚纪念章。')+'<p class="hint">点地面或用左右方向键行走，点场景中的标记互动。黄色箭头标着你。游戏内的价格和时刻为虚构。</p>'+(g.day===1&&g.done==='playing'&&!guided(g)?b('wait5','在长椅等 5 分钟（可能误车）','tiny'):'')+b('restart','重玩今天','light'))
}
function interact(id,el){
 if(id.startsWith('r:'))return ride.open(id.slice(2),el)
 if(g.road&&['day','book','daily','review','file','bag','home','instructions'].includes(id))return ride.open(id,el)
 if(g.road&&id==='save')ride.interrupt()
 if(id==='hard'||id==='easy'){
  g.coach=id==='easy'
  if(g.step)g.warm=4
  redrawPractice()
  return
 }
 if(guided(g)){
  if(id==='warmAgain'||id==='warmBack'){g.warm=id==='warmAgain'?0:Math.max(0,g.warm-1);redrawPractice();return}
  if(id==='hearSample'||id.startsWith('hear-'))return hearCard(id,el)
  if(id==='practiceMic')return practiceMic(el)
  if(id==='tip'||(id==='service'&&g.step===6)){toast(info.tip);return}
  if(id==='counter'&&g.step<=3){if(!db.mute&&info.de)play(.87);else toast(info.zh);return}
 }
 if(id==='instructions')return instructions()
 if(id==='play'||id==='slow')return play(id==='play'?(guided(g)?.87:1):.75)
 if(id==='sound'){token++;db.mute=!db.mute;silence(db.mute);endMic();save();render();toast(db.mute?'静音学习 · 德语字幕已打开':'声音已开启');return}
 if(id==='script'||id==='zh'){endMic();selfUrl='';if(id==='script'){script=!script;if(!script)translation=false}else translation=!translation;g.assists++;render();save();return}
 if(id==='tiles'){
 db.speakFirst=!db.speakFirst
 $('#wordTiles').hidden=db.speakFirst
 $('#line').placeholder=db.speakFirst?'先开口，再输入德语':'输入德语，或点下方词块'
 el.textContent=db.speakFirst?'显示词块':'收起词块'
 el.setAttribute('aria-pressed',String(!!db.speakFirst))
 if(db.speakFirst)toast('已收起词块。接下来先试着自己说。')
 save();return
 }
 if(id==='undo'){$('#line').value=g.draft=draft=draft.trim().split(' ').slice(0,-1).join(' ');save();return}
 if(id==='sample'||id==='tip')return tooltip(id==='sample')
 if(id==='example')return speak(info.answer,0,.9,el)
 if(id==='mic'){
 recorder(el,url=>{selfUrl=url;attempted=false;$('#self').innerHTML='<div class="card"><b>'+esc(info.answer)+'</b><p class="hint">回听自己的表达。对照示范，确认关键内容和语序。录音留在本机。可选本地转写，首次下载约 53 MB，转写结果不代表发音分数。</p><div class="row">'+b('asr','本机识别')+b('mine','回听','light')+b('example','听示范','light')+b('selfPass','我说对了')+b('again','再练','tiny')+'</div><p class="hint" id="asrStatus"></p></div>';$('#dock').scrollTop=$('#dock').scrollHeight},toast);return}
 if(id==='asr'){
 const tip=$('#asrStatus'),url=selfUrl
 if(!tip||!url)return
 const report=t=>{tip.textContent=t;$('#dock').scrollTop=$('#dock').scrollHeight}
 el.disabled=true;report('准备本机识别…')
 import('./asr/asr.js').then(m=>m.recognize(url,report)).then(t=>{
 if(selfUrl!==url||!tip.isConnected)return
 if(!t)return report('没有听清，请靠近麦克风再说一次。')
 draft=t;$('#line').value=t
 report('听到「'+t+'」。已填入输入框，可修正识别偏差，再点「说完了」。')
 $('#line').scrollIntoView({block:'nearest'})
 }).catch(()=>report('本机识别暂不可用。仍可回听、自评或打字。')).finally(()=>el.disabled=false);return}
 if(id==='mine'){attempted=true;return speak(selfUrl,0,1,el)}
 if(id==='selfPass'&&selfUrl){if(!attempted)return toast('请先回听录音再自评。');g.spoken=(g.spoken||0)+1;advance();return}
 if(id==='again'){attempted=false;endMic();$('#self').innerHTML='';bad('已加入复习。试试说慢一些，再录一遍。');return}
 if(['day','book','daily','review','save','file','bag','msg','service'].includes(id)){token++;stop();endMic()}
 if(id==='save')return settings()
 if(id==='day')return calendar(startDay)
 if(id==='book'||id==='daily')return library(g.day)
 if(id==='review')return review()
 if(id==='file')return exam()
 if(id==='bag')return pocket()
 if(id==='home')return home()
 if(id==='nextDay'&&g.done==='won')return startDay(g.day+1,undefined,true)
 if(id==='retry')return startDay(g.day)
 if(id==='wait5'){close();act('wait');return}
 if(id==='restart'){modal('重新开始今天','会更换当天的任务数据。已收集的纪念章和复习记录保留。<div class="task">'+b('retry','开始新一轮')+'</div>');return}
 if(id==='msg')return msg()
 if(id==='counter'){if(g.step===0)return act('go');if(g.step<=3)return play(1);return pocket()}
 if(id==='train'){if(g.step===8)return act('go');g.x=.88;toast(g.step<4?'还没买票，先去左边的售票窗。':'先确认行程，再来上车。');return}
 if(id.startsWith('track-'))return act(id)
 if(id==='service'){g.x=.61;if(g.step===6){tooltip();return};modal('问讯处 · 信息没听清时','<p>问讯员朝你点点头。选择一句请求，再听一遍当前语音。</p>'+['Wie bitte?','Können Sie das bitte wiederholen?','Können Sie bitte langsamer sprechen?','Auf welchem Gleis fährt der Zug ab?'].map((t,i)=>'<div class="card">'+b('ask'+i,icon('sound')+t,'tiny')+'<br>'+['请再说一遍？','请您重复一下好吗？','您能慢一点说吗？','这班车从哪个站台发车？'][i]+'</div>').join(''));return}
 if(id.startsWith('ask')){let t=el.textContent;close();if(!db.mute)speak(t).then(()=>{if(id!=='ask3')play(id==='ask2'?.75:1);else if(g.step>=5)speak(info.r.change)});if(db.mute||id==='ask3'&&g.step<5)toast(id==='ask3'?'先按流程核对车次，留意临时广播。':'已显示德语字幕。');return}
 extra(id,el,g,info,advance,render)
}
document.addEventListener('click',e=>{let el=e.target.closest('button');if(!el)return;let a=el.dataset.gaAction,id=el.dataset.act;if(a)act(a);else if(id)interact(id,el)})
window.addEventListener('pagehide',()=>{stop();endMic();save()})
window.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&document.activeElement===document.body&&!$('#panel').open&&(g.day===1||g.road)){e.preventDefault();act('wait')}})
silence(db.mute);render()
if(g.road)save()
world(()=>g,(x,y)=>{g.x=Math.max(innerWidth<=700?.225:.07,Math.min(innerWidth<=700?.785:.935,x));g.y=Math.max(.745,Math.min(.845,y))})
window.__GA__={
 version:1,reset(seed){
  const game=start(1,seed>>>0)
  if(new URLSearchParams(location.search).has('seed')){
   delete db.progress2
   // Explicit non-saving replays use fixed game time for reproducible snapshots.
   // Normal play (including the public tour) always uses the real review clock.
   setup(db).replayClock=Date.UTC(2026,0,1,8,2)
   db.done={};db.bag=[];db.runs={}
  }
  g=db.game=ride.forceClassic?game:born(game)
  close();transition()
 },state:()=>structuredClone({...g,draft}),status:()=>g.road&&g.done==='won'&&g.arrivalTier===0?'draw':g.done,
 legalActions:()=>g.done==='playing'?[...Array.from(document.querySelectorAll('#dock [data-ga-action]'),el=>({id:el.dataset.gaAction,label:el.textContent})),{id:'wait',idle:true,input:{kind:'key',key:'Space'}}]:[],
 step(a){if(!a)return false;act(typeof a==='string'?a:a.id);return true},progress:()=>{
 if(g.done==='won')return 1
 if(g.road)return ride.progress()
 if(warming(g)&&g.step===0)return (g.warm||0)/4/info.length
 if(guided(g)&&info.answer)return (g.step+.9*(g.linked||0)/lessonCard(g,info).pieces.length)/info.length
 let partial=0
 if(info.answer){const a=norm(info.answer),s=norm(draft);partial=s&&a.startsWith(s)?.9*s.length/a.length:0}
 if(info.price)partial=g.coins<=info.price?.9*g.coins/info.price:0
 return Math.max(0,(g.step+partial)/info.length)
 },
 snapshot:()=>structuredClone({g,draft,progress2:db.progress2,done:db.done,bag:db.bag}),restore(s){
  const data=structuredClone(s)
  g=db.game=data.g;draft=data.draft
  for(const k of ['progress2','done','bag'])if(data[k])db[k]=data[k]
  render()
 },
 actionTags(a){const id=typeof a==='string'?a:a.id;if(g.road)return ride.tags(id);return g.day===1&&g.step===5&&id.startsWith('track-')?(+id.split('-')[1]===info.track?['K2:follow']:+id.split('-')[1]===info.old?['K2:violate']:[]):id==='submit'&&g.step===1&&g.day===1?['K1:'+((guided(g)?g.linked===3:info.accept(norm(draft)))?'follow':'violate')]:[]},phase:()=>warming(g)?'warm'+(g.warm||0):'d'+g.day+'s'+g.step
}
window.__GA_READY__=true
