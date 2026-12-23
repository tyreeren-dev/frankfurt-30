import {esc,icon,bars,money} from '../ui.js'
import {speak,stop,chime,cue as cueSound,recorder,endMic} from '../sound.js'
import {db,save} from '../store.js'
import {int2,judge,choices,feedback,buildTiles,stepTitle} from './model.js'
import {hearingMiss,directions,waypoints} from './listen.js'
import {keyParts} from './speechkit.js'
import {scenePairs} from './matches.js'
import {repair,wrongDestination} from './repair.js'
import {lettersBar} from './keypad.js'
import {plans} from './curriculum.js'

const safePrompt=w=>esc(w).replaceAll('／','<br>')
const labelAction={basket:'确认清单',order:'按这个顺序',walk:'到这里',price:'付款',digits:'登记',clock:'设好提醒'}
const fx={ticket:'确认目的地',platform:'上车',basket:'收入包里',order:'顺序已记好',walk:'路线走通了',price:'已付清',digits:'号码已登记',clock:'提醒已设好'}
export function readable(t){
 if(t.format==='walk')return directions(t)
 if(t.format==='price')return money(+t.answer)
 if(t.format==='platform')return 'Gleis '+t.answer
 return t.answer.replaceAll('+',t.format==='basket'?' · ':' → ')
}
export function resultText(t){
 if(t.kind==='job')return t.explain
 if(t.kind==='hear')return (t.errand?.[2]||fx[t.format])+' · '+readable(t)
 return t.answer
}
function routeMap(list){
 const pts=waypoints(list),[x,y]=pts.at(-1)
 const roads='M13 0v126M43 0v126M73 0v126M103 0v126M133 0v126M0 27h146M0 62h146M0 97h146'
 const label=list.length?'已走 '+list.join(' '):'从圆点向上出发。转弯后沿新方向走。'
 return '<svg class="smallMap" role="img" aria-label="'+esc(label)+'" viewBox="0 0 146 126"><rect width="146" height="126" rx="10" fill="#9bc2a9"/><path d="'+roads+'" stroke="#fff2c8" stroke-width="14"/><path d="'+roads+'" stroke="#a99173" stroke-dasharray="4 5"/><polyline points="'+pts.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="#07705f" stroke-linecap="round" stroke-width="6"/><circle cx="73" cy="97" r="6" fill="#0a4b57"/><circle cx="'+x+'" cy="'+y+'" r="9" fill="#ffba33" stroke="#102f40" stroke-width="3"/>'+(list.length?'':'<path d="M73 82V61M64 70l9-9 9 9" fill="none" stroke="#16354a" stroke-width="5"/>')+'</svg>'
}
function clockDial(v){
 const h=Math.floor((+v||0)/100),m=(+v||0)%100
 return '<svg aria-hidden="true" class="dial" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#fffdf7" stroke="#183847" stroke-width="5"/>'+Array.from({length:12},(_,i)=>'<path transform="rotate('+30*i+' 50 50)" d="M50 9v7" stroke="#264855" stroke-width="3"/>').join('')+
 '<g stroke-width="5" stroke-linecap="round"><path transform="rotate('+((h%12)*30+m/2)+' 50 50)" stroke="#153344" d="M50 50V27"/><path transform="rotate('+(m*6)+' 50 50)" stroke="#be4634" d="M50 50V17"/></g><circle fill="#153344" cx="50" cy="50" r="4"/></svg>'
}
const abbr=n=>n>=100?n/100+' €':n+' ct'
const coins=[500,200,100,50,20,10]
const cleanText=t=>t.replace(/[^0-9]/g,'')
const ctrl=(s,i)=>s.started||i>0||db.mute||s.text
// All user inputs are escaped, never used as selectors or speech requests.
export function session({root,t,s,seed,day,step=0,count=1,lead='',confirmed='',guided=false,practice=false,finish,report,active=()=>true}){
 let drawn=false
 let dead=false,self='',recorded=false,asrBusy=false,run=0,error='',tipTimer
 const find=sel=>root.querySelector(sel)
 const on=()=>!dead&&root.isConnected&&active()
 const talk=['talk','reply','move'].includes(t.kind),hearing=t.kind==='hear'
 const clue=hearing?keyParts(t,day,s.index):null
 const groups=clue?.split||[]
 const idTag=practice?'data-practice':'data-ga-action'
 const btn=(id,txt,cls='light',extra='')=>'<button type="button" '+idTag+'="'+id+'" class="'+cls+'" '+extra+'>'+txt+'</button>'
 const tool=(id,txt,cls='tiny',extra='')=>{
  const ga=!practice&&['tiles','undo','example'].includes(id)?' data-ga-action="'+id+'"':''
  return '<button type="button" data-ride="'+id+'"'+ga+' class="'+cls+'" '+extra+'>'+txt+'</button>'
 }
 const pick=choices(t,seed+day*23+step*111)
 const tiles=talk?buildTiles(t,seed+step):[]
 const combos=practice?[]:scenePairs(day,t,seed)
 const coach=s.speed===0
 const early=day<=3&&!practice&&s.speed<2
 const rail=t.format==='ticket'||t.format==='platform'
 const digit=['digits','clock'].includes(t.format)
 const format=t.format
 const back=()=>{if(!dead){run++;dead=true;clearTimeout(tipTimer);stop();endMic();root.onclick=null}}
 const saveIt=()=>{if(on()){report?.(s);save()}}
 const muted=()=>db.mute
 const isOpen=()=>ctrl(s,step)||t.kind==='job'||talk
 const canHear=()=>!!t.de&&t.kind!=='job'&&!muted()
 const hint=()=>t.tip||plans[day-1].tip
 if(hearing&&muted()){s.text=true;s.viewedText=true;s.split=false}
 const markHelp=()=>{s.aid=true}
 function partControls(){
  if(!s.split||!canHear()||!groups.length)return ''
  const focus=Number.isInteger(s.focus)?s.focus:-1
  return '<div class="earPieces">'+
   '<div class="rLine">'+groups.map((_,j)=>tool('clip-'+j,icon('play')+'第 '+(j+1)+' 段','tiny clip'+(focus===j?' chosen':''),'aria-pressed="'+(j===focus)+'"')).join('')+
   (focus>=0&&!s.text?tool('showClip',s.showClip?'收起这段':'只看这段'):'')+'</div>'+
   (focus>=0&&!s.text&&s.showClip?'<div class="singleClip" lang="de">'+esc(groups[focus])+'</div>':'')+
   '<small>'+(focus<0?'点一段听，先只抓一个关键词。':'跟着说一遍，再点上方播放键听完整句。')+'</small></div>'
 }
 function soundControls(){
  if(!t.de||t.kind==='job')return ''
  const full=s.text||muted()
  const isNew=!isOpen()
  const words=s.played?'再听':s.started?'重新听':t.format==='ticket'?'听 Lea 的留言':hearing?'听指令':'听对方'
  const listen=canHear()?btn('go',icon('play')+bars+words,'sound signal',isNew?'data-ga-prompt="go" data-ga-ui="start"':'')+
   (isNew?'':tool('slow','慢放','tiny rate')):''
  return '<div class="rideAudio">'+listen+(muted()?'<span class="quietText">'+icon('mute')+' 字幕练习</span>':tool('text',icon('cc')+(s.text?'收起':'原文')))+(isNew?'':tool('zh',s.translate?'收起中文':'中文'))+'</div>'+
   partControls()+(full||s.translate?'<div class="transcript"><span lang="de">'+esc(t.de)+'</span>'+(s.translate?'<small>'+esc(t.zh)+'</small>':'')+'</div>':'')
 }
 function caseNote(){
  return '<div class="ticketNote"><span>'+esc(t.label)+'</span><div lang="de">'+safePrompt(t.de)+'</div></div>'+
   '<div class="options">'+pick.map((x,i)=>btn('choose-'+i,esc(x),'light option')).join('')+'</div>'
 }
 function action(){
  if(!isOpen())return ''
  if(rail)return '<div class="rTickets"'+(format==='ticket'&&!practice?' data-ga-prompt="choose"':'')+'>'+pick.map((v,i)=>btn('choose-'+i,
    '<span lang="de">'+(format==='ticket'?icon('train')+' '+esc(v):'Gleis '+v)+'</span><small>'+esc(t.dict[v])+'</small>','ticketButton',practice?'':'data-sign="'+esc(format==='ticket'?v:'Gleis '+v)+'"')).join('')+'</div>'
  if(digit){
   const clock=format==='clock'
   return '<div class="numberTask">'+(clock?clockDial(cleanText(s.value||'')):'')+
    '<label>'+(clock?'24 小时制 · 例如 0930':t.answer.length===5?'Postleitzahl · 5 位邮编':day===5?'Warmmiete · 整欧元':day===9?'Schalter · 柜台号':day===27?'Zimmer · 房间号':'Raum · 房间号')+
    '<input class="field deskNumber" data-code inputmode="numeric" maxlength="'+(clock?5:6)+'" placeholder="'+(clock?'HH:MM':'输入数字')+'" autocomplete="off" value="'+esc(s.value||'')+'"></label>'+btn('submit',(t.errand?.[1]||labelAction[format])+icon('next'),'primary')+'</div>'
  }
  if(format==='price')return '<div class="cashier"><div class="coinList">'+coins.map((n,i)=>btn('coin-'+i,abbr(n),n===500?'noteFive':'cashCoin',practice?'':'data-value="'+n+'"')).join('')+'</div><div class="checkout">'+tool('undo','撤回')+btn('submit','付 '+money(payment()),'primary')+'</div></div>'
  const list=s.picked||[],steps=t.answer.split('+').length,walking=format==='walk'
  return '<div class="shelf '+(walking?'walking':'')+'">'+(walking?routeMap(list):'')+'<div><div class="pack">'+Array.from({length:steps},(_,i)=>'<span class="packPlace '+(list[i]?'full':'')+'">'+esc(list[i]||(format==='basket'?'＋':i+1))+'</span>').join('')+tool('undo','撤回')+'</div>'+
    '<div class="merch">'+pick.map((w,i)=>btn('pick-'+i,'<span lang="de">'+esc(w)+'</span>'+(early||s.clue||coach||walking?'<small>'+esc(t.dict[w])+'</small>':''),'item '+(list.includes(w)?'reserved':''),'aria-pressed="'+list.includes(w)+'"'+(practice?'':' data-object="'+esc(w)+'"'))).join('')+
    btn('submit',t.errand?.[1]||labelAction[format],'primary')+'</div></div></div>'
 }
 const payment=()=>(s.cash||[]).reduce((x,y)=>x+y,0)
 function speaking(){
  if(self)return '<div class="voiceCheck"><b>回听时检查关键词和意思</b><div class="rLine">'+tool('myVoice',icon('play')+'回听自己','sound')+tool('hearModel','听示范','light')+tool('another','重录')+tool('recognize','本机转写','tiny',asrBusy?'disabled':'')+'</div><small>转写可选，首次约 53 MB。录音只在本页回听，转写不评发音。</small><div class="rLine">'+tool('spoken','自己说到了','primary')+tool('later','需要再练','light')+'</div></div>'
  if(s.compare)return '<div class="voiceCheck"><b>意思和关键条件都说到了吗？</b><p lang="de">'+esc(t.answer)+'</p><small>'+esc(t.tip)+'</small><div class="rLine">'+tool('same','意思一致 · 自评','primary')+tool('later','稍后再练','light')+tool('another','重新说')+'</div></div>'
  const show=!!s.tiles
  const field=practice?'practiceLine':'rideAnswer'
  const letters=!show&&/[äöüß]/i.test(t.answer)?'<div class="extraKeys" hidden>'+lettersBar(field)+'</div>':''
  const line='<div class="rLine entry"><input aria-label="德语回答" class="field travelInput" id="'+field+'" lang="de" spellcheck="false" autocomplete="off" autocapitalize="sentences" placeholder="'+(early?'可以先用词块，也可直接输入':'试着先说，再用德语输入')+'" value="'+esc(s.value||'')+'" maxlength="170">'+(s.value?tool('undo','撤回','tiny'):'')+btn('submit','发给对方'+icon('next'),'primary')+'</div>'
  const support=show?'<div class="pieces2">'+tiles.map(([word,zh],i)=>btn('tile-'+i,'<span lang="de">'+esc(word)+'</span>'+(zh?'<small>'+esc(zh)+'</small>':''),'item')).join('')+'</div>':''
  return line+letters+support+'<div class="rLine routes">'+tool('tiles',show?'收起词块':'用词块',early&&!show?'light':'tiny')+
   (muted()?'':tool('mic',icon('mic')+'录音','tiny recordMe'))+
   tool('compare','开口自评')+
   tool('example','看示范')+'</div>'
 }
 function heardClue(){
  if(!clue)return ''
  return '<div class="heardClue" lang="de">'+clue.split.map((line,i)=>clue.keys.includes(i)?'<mark>'+esc(line)+'</mark>':esc(line)).join(' ')+'</div>'+
   (muted()?'':'<div class="rLine">'+tool('repeatFull',icon('play')+'整句','tiny')+
     clue.keys.map(i=>tool('repeatPart-'+i,icon('play')+(clue.keys.length===1?'关键处':'第 '+(i+1)+' 段'),'tiny')).join('')+'</div>')
 }
 function answerGuide(){
  const mismatch=talk&&wrongDestination(t,s.value)
  return '<div class="correction"'+(Number.isInteger(s.chosenIndex)?' data-ga-confirmed="choose-'+s.chosenIndex+'"':'')+'><strong>'+(t.kind==='job'?'关键证据':talk?'一种说法':'对照一下')+'</strong>　<b lang="de">'+esc(readable(t))+'</b>'+
   (talk&&!muted()?tool('hearModel',icon('play')+'听示范'):'')+
   heardClue()+'<p>'+esc(t.kind==='job'?t.explain:talk?hint():t.zh)+'</p>'+ (hearing?'<p>'+esc(t.tip)+'</p>':'')+
   (talk&&t.alt?.length?'<span class="also">也可以说 <span lang="de">'+esc(t.alt[0])+'</span></span>':'')+
   '<div class="rLine">'+btn('continue','带着提示继续'+icon('next'),'primary')+
   (talk&&s.value&&!mismatch?tool('equal','我的说法也可以 · 自评'):'')+((s.tries||0)<2&&t.kind!=='job'?tool('return','自己试试','light'):'')+'</div></div>'
 }
 function draw(keep=false){
  if(!on())return
  const was=root.scrollTop
  const prev=document.activeElement
  const contains=root.contains(prev)&&prev?.matches(':focus-visible')
  const token=prev?.getAttribute(idTag)||prev?.dataset.ride
  const range=keep&&contains&&prev.matches('input')?[prev.selectionStart,prev.selectionEnd,prev.selectionDirection]:null
  const first=step===0&&day===1&&!practice
  const newHear=hearing&&!isOpen()
  if(!practice)document.documentElement.dataset.gaState=first&&newHear?'ready':'playing'
  const propGoal=day===2&&hearing?'按 Lea 的要求装包，点上面的物品或下方的词。':
   !combos.length?'':day===16?'按颜色和尺码选夹克。也可以在下方选两个词。':'按大小和毛色找小狗。也可以在下方选两个词。'
  const taskLine=first&&s.example?'看清目的地，下一步去售票窗。':first&&!newHear?(t.pool.length===2?'去哪儿？点站牌或车票。':'Lea 最终要去哪里？选一张车票。'):(!practice&&!newHear&&propGoal)||t.goal
  const cue=(s.clue||coach||early&&(hearing||day===1&&talk))?hint():''
  root.classList.toggle('sameBeat',drawn)
  drawn=true
  root.innerHTML='<div class="person2"><canvas width="42" height="42"></canvas><span>'+esc(t.name)+'</span></div><div class="rideText">'+
  '<div class="rideMeta"><span>'+esc(t.kind==='job'?'换位 · '+t.name:t.name+' · '+stepTitle(t))+'</span>'+
    '<div class="roadDots" aria-label="第 '+(step+1)+' 步，共 '+count+' 步">'+Array.from({length:count},(_,j)=>'<i class="'+(j<=step?'on':'')+'"></i>').join('')+' '+(step+1)+'/'+count+'</div></div>'+
   '<h2 data-ga-goal '+(first&&newHear?'data-ga-copy="subtitle"':'')+(first&&!newHear&&!s.example?' data-ga-confirmed="go"':'')+'>'+esc(taskLine)+'</h2>'+
   (lead&&!s.example?'<div class="smallWin '+(guided?'guided':'')+'"'+(confirmed?' data-ga-confirmed="'+confirmed+'"':'')+'>'+esc(lead)+'</div>':'')+
   '<div class="rideContent">'+
    (s.example?answerGuide(): (newHear?'<div class="voiceIntro">'+soundControls()+'</div>':soundControls())+
    (talk?speaking():t.kind==='job'?caseNote():action()))+
    '<div role="status" class="problem">'+esc(error)+'</div>'+
    (!s.example&&!s.compare&&cue?'<p class="shortTip">'+icon('info')+'<span>'+esc(cue)+'</span></p>':'')+
   '</div><div class="rideFoot">'+
   (!s.example&&!s.compare&&!self?(!cue?tool('clue','给个技巧'):'')+(!newHear&&hearing&&canHear()?tool('split',s.split?'合起来':'拆开听','tiny split','aria-expanded="'+!!s.split+'"'):'')+(!talk&&!newHear?tool('example','看解法'):''):'')+
   (practice?tool('later','先放一放'):tool('pace','调难度')+tool('tools','随身笔记')+(day===1?tool('classic','完整赶车'):'') )+'</div></div>'
  const shelf=combos.length&&find('.merch')
  if(shelf){
   shelf.dataset.matches=JSON.stringify(combos)
   shelf.addEventListener('takeBoth',e=>act('match-'+e.detail))
  }
  const input=find('input')
  if(input){
   const keys=find('.extraKeys')
   if(keys)input.onfocus=()=>{keys.hidden=false}
   input.oninput=()=>{
    if(error){error='';const alert=find('.problem');if(alert)alert.textContent=''}
    s.value=digit?input.value.replace(t.format==='clock'?/[^0-9:]/g:/[^0-9]/g,'').slice(0,5):input.value
    if(digit){input.value=s.value;const dial=find('.dial');if(dial)dial.outerHTML=clockDial(cleanText(s.value))}
    saveIt()
   }
   input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();act('submit')}}
  }
  root.scrollTop=keep?was:0
  if(s.example&&!keep&&!practice){
   // Let the learner see the explanation and the way forward on short screens.
   const next=find('[data-ga-action="continue"]')
   if(next&&next.getBoundingClientRect().bottom>innerHeight){
    const start=find('.correction')||root
    const delta=Math.min(next.getBoundingClientRect().bottom-innerHeight+12,start.getBoundingClientRect().top-12)
    if(delta>0)window.scrollBy(0,delta)
   }
  }
  if(range&&input){
   input.focus({preventScroll:true})
   input.setSelectionRange(...range)
  }else if(contains&&token){
   const current=[...root.querySelectorAll('button')].find(b=>b.getAttribute(idTag)===token||b.dataset.ride===token)
   ;(current||find('input')||find('button'))?.focus({preventScroll:true})
  }
  root.querySelector('.person2 canvas')?.dispatchEvent(new CustomEvent('portrait',{bubbles:true,detail:t.who}))
 }
 function warn(txt){
  error=txt
  const el=find('.problem')
  if(el){el.textContent=txt;if(el.getBoundingClientRect().bottom>innerHeight-10||el.offsetTop>root.clientHeight+root.scrollTop)el.scrollIntoView({block:'nearest'})}
 }
 function play(rate=1){
  if(!on()||!canHear())return
  const first=!s.started&&!s.text
  s.plays=(s.plays||0)+1
  if(first){s.started=true;draw();if(!practice&&t.format==='ticket')cueSound('Lea')}
  const turn=++run
  if(rate<1){s.slow=true;if(hearing)markHelp()}
  saveIt()
  const el=find('['+idTag+'="go"]')
  if(el)el.innerHTML=icon('play')+bars+'播放中'
  speak(t.de,t.v,rate,el).then(ok=>{
   if(!on()||run!==turn)return
   if(ok){s.played=true;const fresh=find('['+idTag+'="go"]');if(fresh)fresh.innerHTML=icon('play')+bars+'再听';saveIt()}
   else if(!document.querySelector('.playing')&&!document.querySelector('#panel')?.open&&!muted()){
    const fresh=find('['+idTag+'="go"]')
    if(fresh)fresh.innerHTML=icon('play')+bars+'重新听'
    warn('没听到？点「原文」看德语，也可以重听。')
   }
  })
 }
 const complete=(mark)=>{
  if(!on())return
  back();finish(mark,t,s)
 }
 function compare(){
  if(!s.value?.trim())return warn(digit?'先填好数字。':'先用德语输入，或用词块组一句。也可以开口后自评。')
  attempt(s.value)
 }
 function attempt(value){
  if(!on()||s.example)return
  if(judge(t,value)){
   if(hearing&&!s.played&&!s.text&&!muted())s.partial=true
   return complete(feedback(t,s))
  }
  if(talk&&!s.focusTag)s.focusTag=repair(t,String(value)).tag
  const hintError=hearing?hearingMiss(t,value,clue.name):null
  if(hintError&&!s.focusTag)s.focusTag=hintError.tag
  s.tries=(s.tries||0)+1
  s.clue=true
  const binary=t.kind==='job'||rail&&pick.length===2
  if(format==='platform'&&s.tries>=2&&!practice)return complete('miss')
  if(s.tries>=2||binary){
   s.example=true
   error=talk?(wrongDestination(t,s.value)?'目的地不同，照这张票会去错城市。这次先用上面的说法。':repair(t,String(value)).text):'这一处留待换个场景再试。'
  }else if(talk){
   error=repair(t,String(value)).text
  }else{
   error=hintError?.text||t.tip
  }
  saveIt();draw(true);warn(error);if(practice)chime(false);else cueSound('correction')
 }
 function act(id,el){
  if(!on())return
  if(!practice)document.dispatchEvent(new CustomEvent('characteraction',{detail:id}))
  const [key,ix]=id.split('-'),n=Number(ix)
   if(!['go','slow','hearModel','myVoice','recognize'].includes(id)){error='';const a=find('.problem');if(a)a.textContent=''}
  if(id==='go')return muted()?(s.text=true,s.viewedText=true,s.started=true,draw(),saveIt()):play(coach?.9:1)
  if(id==='slow')return play(.76)
  if(id==='split'&&canHear()&&hearing){
   s.split=!s.split;s.showClip=false
   saveIt();draw()
   if(s.split)find('.earPieces')?.scrollIntoView({block:'nearest'})
   return
  }
  if(key==='clip'&&s.split&&groups[n]&&canHear()){
   const turn=++run
   s.aid=true;s.segmented=true;s.focus=n;s.showClip=false
   saveIt();draw(true)
   return speak(groups[n],t.v,.92,find('[data-ride="'+id+'"]')).then(ok=>{
    if(on()&&turn===run&&!ok)warn('这一段暂时播不了。可以点「只看这段」或再听整句。')
   })
  }
  if(id==='showClip'&&s.split&&groups[s.focus]){
   s.showClip=!s.showClip
   if(s.showClip)s.viewedText=true
   saveIt();draw(true);find('.singleClip')?.scrollIntoView({block:'nearest'});return
  }
  if(s.example&&hearing&&canHear()&&(id==='repeatFull'||key==='repeatPart'&&groups[n])){
   run++
   return speak(id==='repeatFull'?t.de:groups[n],t.v,id==='repeatFull'?1:.9,el)
  }
  if(id==='myVoice'&&self){
   const cur=self,turn=++run
   speak(cur,0,1,el).then(ok=>{if(on()&&turn===run&&self===cur){recorded=ok;if(ok)warn('已回听。请对照示范检查意思。')}})
   return
  }
  if(id==='hearModel'){
   run++;if(!s.example){s.aid=true;saveIt()}
   return speak(t.answer,0,.93,el)
  }
  if(id==='mic'&&el){
   run++
   return recorder(el,url=>{if(!on())return;self=url;recorded=false;draw()},warn)
  }
  if(id==='recognize'&&self&&!asrBusy){
   const old=self
   asrBusy=true;el.disabled=true;warn('准备本地识别…')
   import('../asr/asr.js').then(m=>m.recognize(old,x=>{if(on()&&old===self)warn(x)})).then(line=>{
    if(!on()||old!==self)return
    if(!line)return warn('暂时没听清。可以回听自评，或重录。')
    s.value=line;s.asr=true;self='';endMic();draw();saveIt();warn('已写入转写结果。请修正听写偏差再发送。')
   }).catch(()=>{if(on()&&old===self)warn('识别暂不可用，可以回听自评或改用打字。')}).finally(()=>{asrBusy=false;el.disabled=false})
   return
  }
  if(id==='spoken'&&self)return recorded?complete(s.aid?'micHelp':'mic'):warn('请先完整回听一次自己的录音。')
  if(id==='same'&&s.compare)return complete(s.selfGuided===false?'oral':'oralHelp')
  if(id==='equal'&&s.example&&!wrongDestination(t,s.value))return complete('oralHelp')
  if(id==='another'){if(s.compare)s.seenModel=true;self='';s.compare=false;run++;stop();endMic();saveIt();draw();return}
  if(id==='later')return complete(self||s.compare||s.tries?'miss':'pass')
  if(id==='continue'&&s.example)return complete(s.tries?'miss':'model')
  if(id==='return'&&s.example&&s.tries<2){s.example=false;s.seenModel=true;markHelp();saveIt();draw();return}
  if(s.example)return
  if(id==='text'||id==='zh'){
   if(id==='text'){s.text=!s.text;if(!s.text)s.translate=false}else{s.translate=!s.translate;if(s.translate)s.text=true}
   if(hearing){s.started=true;s.viewedText=true}
   else if(s.translate||s.text)markHelp()
  }else if(id==='tiles'){
   s.tiles=!s.tiles
   if(s.tiles){s.built=true;markHelp()}
  }else if(id==='clue'){s.clue=true;markHelp()}
  else if(id==='example'){s.example=true;s.seenModel=true;markHelp();run++;stop()}
  else if(id==='compare'){
   if(wrongDestination(t,s.value))return warn('写下的目的地和要买的车票不同。先改地名，或清空输入框后重新说。')
   s.selfGuided=!!(s.aid||s.seenModel||s.built||s.tries)
   s.compare=true;markHelp()
  }
  else if(key==='tile'&&s.tiles&&tiles[n]){
   s.value=((s.value||'')+' '+tiles[n][0]).trim().slice(0,170)
   markHelp()
  }
  else if(id==='undo'){
   if(talk)s.value=(s.value||'').trim().split(' ').slice(0,-1).join(' ')
   else if(format==='price')s.cash?.pop()
   else s.picked?.pop()
  }
  else if(key==='coin'&&coins[n]){
   if(payment()+coins[n]>2000)return warn('今天口袋里只有 20 欧。')
   ;(s.cash??=[]).push(coins[n])
  }
  else if(key==='match'&&combos[n]&&isOpen()){
   const choice=combos[n]
   s.picked=choice.every(w=>s.picked?.includes(w))?[]:choice.slice()
  }
  else if(key==='pick'&&pick[n]){
   const v=pick[n];s.picked??=[]
   if(s.picked.includes(v))s.picked=s.picked.filter(w=>w!==v)
   else if(s.picked.length<t.answer.split('+').length)s.picked.push(v)
   else return warn('位置满了，再点一下就能取消选择。')
  }
  else if(key==='choose'&&pick[n]&&isOpen()){s.chosenIndex=n;return attempt(pick[n])}
  else if(id==='submit'){
   if(talk||digit)return compare()
   if(format==='price')return payment()?attempt(String(payment())):warn('请先把钱放在柜台上。')
   if((s.picked||[]).length!==t.answer.split('+').length)return warn('还有空位。先选齐，再确认。')
   return attempt(s.picked.join('+'))
  }else return
  saveIt();draw(!s.example&&id!=='tiles')
  if(!practice&&talk&&['tiles','text','zh','clue'].includes(id)){
   // A short phone may need a little extra vertical room after expanding a tool.
   const actions=find('.routes')
   if(actions&&actions.getBoundingClientRect().bottom>innerHeight-6)actions.scrollIntoView({block:'nearest'})
  }
  if(s.tiles&&key==='tile'){
   const input=find('input');if(input)input.scrollLeft=input.scrollWidth
   if(!muted()&&tiles[n]){run++;speak(tiles[n][0],0,.92,find('['+idTag+'="'+id+'"]'))}
  }
 }
 root.onclick=e=>{
  const el=e.target.closest('button')
  if(!el||!root.contains(el))return
  const id=el.getAttribute(idTag)||el.dataset.ride
  if(!id)return
  e.stopPropagation()
  if(['pace','tools','classic'].includes(id)){
   root.dispatchEvent(new CustomEvent('rideopen',{detail:id,bubbles:true}));return
  }
  act(id,el)
 }
 draw()
 return {draw,play,act,back,auto(){if(step>0&&canHear()&&!s.example&&(!s.started||!hearing)){s.started=true;play(coach?.9:1)}},stopSound(){run++;stop();endMic();self='';recorded=false}}
}
