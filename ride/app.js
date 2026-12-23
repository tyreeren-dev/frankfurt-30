import {db,save} from '../store.js'
import {esc,$,button as b,icon,toast,close} from '../ui.js'
import {stop,chime,endMic,cue} from '../sound.js'
import {face} from '../world.js'
import {route} from '../station.js'
import {born,setup,prepare,activity,context,badges,clean,markEvidence,ruleName,int2,choices,tag} from './model.js'
import {session,readable,resultText} from './play.js'
import {plans,stages} from './curriculum.js'
import {hub} from './hub.js'
import {platformTags} from './listen.js'
import {directionTags} from './repair.js'
import {showRoute} from './ticket.js'
import {keyParts} from './speechkit.js'
import {budget} from './daily.js'
import {inputTag,showValue} from './numbers.js'

const roadKey=(d,v)=>v?'road'+d:d
const at=(id,txt,cls='light')=>{
 const button=b('r:'+id,txt,cls)
 return ['again','checkpoint'].includes(id)?button.replace('<button','<button data-ga-ui="retry"'):button
}
export function connect({get,next,render,begin}){
 let player,part
 const url=new URLSearchParams(location.search)
 const fresh=!db.progress2&&!db.game.road&&!db.game.step&&!db.game.warm&&!db.game.draft&&db.game.coach===undefined&&!db.game.heard&&!db.game.turn&&db.game.done==='playing'
 const seeded=url.has('seed')
 const forceClassic=url.has('classic')&&seeded
 const p=()=>setup(db)
 const unpack=(g,day,seed,resume,modern)=>{
  const runs=db.runs??={}
  const to=roadKey(day,modern),from=roadKey(g.day,g.road)
  if(resume&&to===from)return g
  if(from!==to)runs[from]=g
  const prev=resume?runs[to]:null
  delete runs[to]
  if(prev)return prev
  const start=begin(day,seed)
  if(modern&&g.day===day&&g.road&&!resume&&g.done==='won'){
   start.seed=g.seed+1+((Math.floor(Math.random()*13))*3)
  }
  return modern?born(start,p().done[day]?.runs||0):start
 }
 const choose=(d,v=true,again=false)=>{
  if(!(d>=1&&d<=30))return
  next(d,undefined,!again,v)
 }
 function initial(g){
  // A saved legacy scene stays exactly where it was, including any partial answer.
  const switchOnce=url.get('tour')==='2'&&!p().tour
  if(switchOnce)p().tour=true
  if(!forceClassic&&!g.road&&(fresh||switchOnce))return unpack(g,g.day,g.seed,true,true)
  return g
 }
 function destroy(){
  player?.back();player=null;part=null
  $('#dock').onclick=null
  $('#dock').classList.remove('ride','finalStop')
  document.body.classList.remove('onRoad')
 }
 function digest(g){
  if(!g.road)return
  prepare(g,p());return context(g)
 }
 function points(g){
  if(!g.road||g.done!=='playing')return ''
  const s=g.state,t=activity(g)
  const flag=(id,txt,x,y,active=false)=>'<button class="'+(active?'active':'')+'" style="left:'+x+'%;top:'+y+'%" data-act="r:'+id+'">'+txt+'</button>'
  if(s.example)return ''
  const rail=day1(g)
  if(t.format==='platform')return ''
  if(rail&&g.step===1){
   return '<button type="button" class="ticketSlip" data-act="r:hear" title="'+(db.mute?'看售票员原话':'再听售票员')+'">'+
    '<span class="slipBand"><b>'+icon(db.mute?'cc':'play')+'售票窗</b><span data-end="word">车票预览</span></span>'+
    '<span class="slipStops" lang="de"><b data-end="from">Frankfurt</b><i aria-hidden="true">→</i><b data-end="to">…</b></span></button>'
  }
  const tag=inputTag(t)
  if(tag)return '<button type="button" class="fieldSign '+t.format+'" data-act="r:hear" title="'+(db.mute?'看德语原文':'重听对方的话')+'">'+
   '<span class="fieldLine"><span lang="de">'+icon(db.mute?'cc':'play')+' '+tag.name+'</span><b lang="de" data-number></b></span>'+
   '<span class="valueLine"><small data-label></small><strong lang="de" data-said hidden></strong></span></button>'
  if(t.kind==='job')return flag('note',icon('file')+' '+esc(t.label),g.scene===1?27:70,48)
  const text=rail?'Lea 的留言':t.name
  return flag('hear',icon(t.kind==='hear'?'sound':'mail')+' '+esc(text),g.scene===1?26:71,48,true)
 }
 function day1(g){return g.day===1}
 function finish(mark,t,s){
  const g=get()
  if(g.done!=='playing'||s!==g.state)return
  const day=g.day,ledger=p()
  if(seeded&&ledger.replayClock)ledger.replayClock+=60000
  markEvidence(ledger,day,s.key,t,s,mark,seeded?ledger.replayClock:undefined)
  g.errors+=s.tries||0
  g.assists+=clean(mark)?0:1
  const proof={key:s.key,focus:s.focusTag,chosenIndex:s.chosenIndex,mark,label:resultText(t),goal:t.goal,answer:readable(t),hint:t.kind==='job'?t.explain:t.tip,tries:s.tries||0,index:s.index}
  if(t.kind==='hear'){
   proof.listen=keyParts(t,day,s.index)
   proof.v=t.v
   const reading=inputTag(t,t.answer)
   if(reading?.line)proof.reading=reading.line
  }else if(t.kind==='job')proof.note=t.de
  else proof.spoken=true
  g.proof.push(proof)
  if(t.format==='price')g.spent=+t.answer
  if(day1(g)&&s.key==='talk')g.spent=route(g.seed).price
  const failed=t.format==='platform'&&s.tries>=2,final=g.step>=g.steps.length-1
  const outcome=failed?'fail':final?'celebrate':'react'
  const item=day===1?'ticket':t.format==='price'||t.format==='basket'?'bag':'letter'
  document.dispatchEvent(new CustomEvent('characterresult',{detail:{outcome,item}}))
  if(failed){
   g.done='lost';g.x=.48;g.y=.8
   save();render();cue('next-service')
   return
  }
  if(g.step>=g.steps.length-1)return arrive()
  g.step++;g.state={}
  g.x=day1(g)?g.step===1?.24:.56:g.scene===1?[.28,.45,.59][g.step-1]:[.59,.37,.56][g.step-1]
  g.y=g.step%2?.773:.805
  render();save()
  if(day1(g))cue(g.step===1?'agency':'platform')
  if(!player||db.mute||!part.de||part.kind==='job'){if(!day1(g))chime()}
  else player.auto()
 }
 function arrive(){
  const g=get(),day=g.day,old=p().done[day],info=context(g)
  g.done='won';g.x=day1(g)?.73:.59;g.y=.785
  // All routes make narrative progress. Direct help still matters in the results.
  const supplied=g.caughtLater||g.proof.some(x=>['model','miss','pass'].includes(x.mark))
  g.arrivalTier=supplied?0:g.proof.every(x=>clean(x.mark))?2:1
  p().done[day]={at:seeded&&p().replayClock||Date.now(),runs:1+(old?.runs||0),proof:g.proof,tier:g.arrivalTier,best:Math.max(old?.best||0,g.arrivalTier)}
  db.done[day]??={errors:g.errors,assists:g.assists,seed:g.seed}
  if(!db.bag.includes(info.reward))db.bag.push(info.reward)
  render();save();cue('arrival')
 }
 function end(g,d){
  const shortName={arrival:'去向',listen:'听力',job:'判断',talk:'表达',reply:'接话'}
  const info=context(g),day=g.day,won=g.done==='won',last=g.proof.at(-1)
  const done=g.proof.filter(x=>clean(x.mark)).length,repeat=g.proof.find(x=>!clean(x.mark))
  const short=done===g.proof.length?'本轮都独立完成。之后换个场景再检查。':repeat?'下次换题再试「'+ruleName(repeat.key)+'」。':''
  const section=day%5===0
  const endText=day===1?(g.caughtLater?'改乘下一班，':'')+'坐上去 '+route(g.seed).city+' 的车了！':''
  const here=day===1?'第一张车票':info.reward
  const title=day===30?'市民节的灯亮了。':endText||info.end
  const schedule=won&&[5,15,30].includes(p().minutes)?budget(p(),g,db.exam,db.mute):null
  const nextClass=schedule?'light':'primary'
  const nextDay=day<30?at('next','第 '+(day+1)+' 天 · '+esc(tag(day+1))+icon('next'),nextClass):at('file','准备模拟考'+icon('next'),nextClass)
  const routine=schedule?at('plan',schedule.finished?'✓ 今天练完了 · 看记录':'今日 '+schedule.steps.filter(x=>x.done).length+'/'+schedule.steps.length+' · '+schedule.steps.find(x=>!x.done)?.name+icon('next'),'primary'):''
  const options=routine+nextDay+
   (section?at('bench','本章考场任务'):day===1?at('reverse','换你来卖票'):at('edit','帮忙改一句'))+
   (routine?'':at('plan','我的 A1'))+(section?at('call-'+(day/5-1),icon('mail')+'街坊来电'):at('home','布置新家','tiny'))
  d.classList.toggle('sameBeat',d.classList.contains('finalStop'))
  d.classList.add('finalStop')
  d.innerHTML='<div class="keepsake '+(won?'':'delay')+'">'+icon(won?'ticket':'clock')+'<span>TAG '+int2(day)+'</span></div>'+
   '<div class="rideText"><div class="rideMeta">'+(won?(g.arrivalTier===2?'独立完成':g.arrivalTier===0?'同行完成':'完成任务')+' · '+esc(here):'晚一步 · 下一班车仍可用原票')+'</div>'+
   '<h2 data-ga-goal>'+esc(won?title:'没赶上这班车。Lea 帮你留了下一班的座位。')+'</h2>'+
   (won?'<div class="proofList">'+g.proof.map(z=>'<span class="'+(clean(z.mark)?'ind':'')+'">'+esc(shortName[z.key]+' · '+badges[z.mark])+'</span>').join('')+'</div><p class="shortTip">'+esc(short)+'</p>':
    '<p class="shortTip" data-ga-cause><span>广播指向 <b lang="de">'+esc(last.answer)+'</b>。'+esc(last.hint)+' 不用重新买票。</span></p>')+
   '<div class="rLine proceeds">'+(won?options:at('continue','跟着 Lea 上下一班','primary')+at('checkpoint','自己再听一条新广播'))+'</div>'+
   '<div class="rideFoot">'+(won?at('debrief','看决定和技巧','tiny')+at('again','换个任务重玩','tiny'):at('debrief',db.mute?'看刚才的广播':'听刚才的广播','tiny'))+
     (day===1?at('classic','完整赶车','tiny'):'')+'</div></div>'
  d.scrollTop=0
 }
 function show(g){
  const d=$('#dock')
  d.className='ride'
  document.body.classList.add('onRoad')
  if(g.done!=='playing'){end(g,d);return}
  const t=part=activity(g),s=g.state,z=g.proof.at(-1)
  if(s.speed===0&&t.kind==='talk'&&!s.built&&!s.value){s.tiles=true;s.built=true;s.aid=true}
  let lead=z?(z.spoken?'参考说法 · ':'')+z.label:''
  if(t.format==='platform'&&z?.key==='talk')lead='已拿到去 '+route(g.seed).city+' 的票'
  if(z&&!clean(z.mark))lead=badges[z.mark]+' · '+lead
  const report=day1(g)&&g.step===1?state=>showRoute($('#spots .ticketSlip'),state.value):
    inputTag(t)?state=>showValue($('#spots .fieldSign'),t,state):null
  report?.(s)
  player=session({root:d,t,s,day:g.day,seed:g.seed,step:g.step,count:g.steps.length,lead,report,confirmed:Number.isInteger(z?.chosenIndex)?'choose-'+z.chosenIndex:'',guided:!!z&&!clean(z.mark),finish,active:()=>g===get()&&s===g.state})
 }
 function chapter(g){
  const stage=plans[g.day-1].stage
  const days=Array.from({length:5},(_,i)=>stage*5+i+1)
  const name=stages[stage][0]
  const dots=days.map(d=>'<i class="'+(p().done[d]?'checked':g.day===d?'here':'')+'"></i>').join('')
  const done=days.filter(d=>p().done[d]).length
  return '<button data-act="r:passport" id="chapter" aria-label="我的 A1 · 第 '+(stage+1)+' 章 '+name+' · 当前章节已完成 '+done+' 天"><span>我的 A1</span>'+name+'<span aria-hidden="true">'+dots+'</span></button>'
 }
 const menu=hub({get,choose,p,open})
 function interrupt(){
  player?.stopSound()
  if(player)player.draw(true)
  stop();endMic()
 }
 function open(id,el){
  const g=get()
  if(id==='passport')id='plan'
  if(id==='hear'||id==='note'){
   if(!player)return
   if(id==='note'){g.x=g.scene===1?.33:.62;$('#dock .ticketNote')?.scrollIntoView({block:'nearest'});return}
   g.x=g.day===1&&g.step===1?.24:g.scene===1?.30:.60
   if(db.mute){$('#dock .transcript')?.scrollIntoView({block:'nearest'});toast('静音中，德语原文已展开。');return}
   return player.act('go')
  }
  if(id==='next'&&g.done==='won')return choose(g.day+1)
  if(id==='again'){choose(g.day,true,true);cue('new-ticket');return}
  if(id==='continue'&&g.done==='lost'){g.caughtLater=true;return arrive()}
  if(id==='checkpoint'&&g.done==='lost'){
   const prior=g.state
   g.state={key:'listen',speed:1,tries:0,index:(prior.index+1)%4}
   g.done='playing';g.proof.pop()
   render();save();cue('retry');player.auto();return
  }
  if(id==='road')return choose(g.day)
  interrupt()
  return menu(id,el)
 }
 function action(id){
  if(get().done!=='playing')return
  if(id==='wait'){
   const g=get()
   g.waits=(g.waits||0)+1
   const clock=$('#hud .watchTime')
   if(clock)clock.textContent=context(g).time
   save();toast('等了一分钟 · '+context(g).time+'　这段练习不用赶时间。')
   return
  }
  return player?.act(id)
 }
 function tags(id){
  const g=get()
  if(!part)return []
  if(id.startsWith('choose-')&&part.format==='ticket'){
   const choice=choices(part,g.seed+g.day*23+g.step*111)[+id.split('-')[1]]
   return ['K1:'+(choice===part.answer?'follow':'violate')]
  }
  if(id==='submit'&&part.kind==='talk')return directionTags(part,g.state.value||'')
  if(id.startsWith('choose-')&&part.format==='platform')return platformTags(part,choices(part,g.seed)[+id.split('-')[1]])
  return []
 }
 function progress(){
  const g=get(),s=g.state
  let part=s.example?.55:s.played?.3:s.started?.15:0
  if(s.value)part=Math.max(part,.4)
  if(s.picked?.length||s.cash?.length)part=.5
  return (g.step+part)/g.steps.length
 }
 let resizeTicket
 new ResizeObserver(()=>{
  cancelAnimationFrame(resizeTicket)
  resizeTicket=requestAnimationFrame(()=>{
   if(!get().road)return
   const h=($('#dock').offsetHeight+12)+'px'
   if(document.body.style.getPropertyValue('--rest')!==h)document.body.style.setProperty('--rest',h)
   $('#street').classList.add('measured')
  })
 }).observe($('#dock'))
 // Closing a practice sheet can advance today's plan without changing the story.
 $('#panel').addEventListener('close',()=>{
  const g=get()
  if(g.road&&g.done==='won'&&!$('#panel').open&&(p().minutes||$('#dock .proceeds .primary[data-act="r:plan"]')))end(g,$('#dock'))
 })
 document.addEventListener('portrait',e=>face(e.detail,e.target))
 document.addEventListener('rideopen',e=>open(e.detail))
 return {initial,unpack,destroy,digest,show,points,chapter,open,action,tags,progress,forceClassic,interrupt}
}
