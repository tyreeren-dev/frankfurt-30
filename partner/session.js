// 11 learner turns on one original, pre-timed track. All controls are local.
// "cue" starts the audio for the turn, sometimes with the partner's reply.
// "line" starts just the new prompt, so replays do not repeat the previous reply.
'use strict'
const turns=[
 {cue:0,line:.5,end:2.13,part:0,tag:'介绍自己',de:'Stellen Sie sich bitte vor.',zh:'请介绍一下自己。',task:'先说名字和住处',tip:'Ich heiße … Ich wohne in …',why:'先说自己能说的两项。完整介绍时，再补年龄、来自哪里、语言、职业和爱好。',check:'对方能听清你的名字、年龄、来处、住处、语言、职业和爱好吗？'},
 {cue:33,end:35.76,part:0,tag:'回应',de:'Können Sie Ihren Namen bitte buchstabieren?',zh:'请把你的名字拼出来。',task:'把姓拼给对方听',tip:'Mein Familienname ist …',why:'buchstabieren 是逐个报字母。先说姓，再一个字母一个字母地说。',check:'对方能写出正确的姓吗？'},
 {cue:44,end:46.04,part:0,tag:'回应',de:'Können Sie mir Ihre Nummer sagen?',zh:'可以告诉我你的号码吗？',task:'逐位报出练习号码',tip:'Meine Nummer ist …',why:'把数字两三位分一组，遇到 0 也要读出来。',check:'听的人能写出五位数字吗？'},
 {cue:56,end:57.03,part:1,tag:'你先提问',de:'das Frühstück',zh:'早餐',task:'问对方早餐吃什么',tip:'Was essen Sie …?',why:'想知道吃什么，用 Was 开头。把 zum Frühstück 放在句尾。',check:'要问吃什么。如果问 Wann，对方会告诉你时间。'},
 {cue:65.5,line:69,end:70.57,part:1,tag:'听完回答',prev:'Zum Frühstück esse ich Brot mit Käse.',de:'Wann gibt es Frühstück?',zh:'早餐我吃面包配奶酪。几点有早餐？',task:'听对方反问，再回答',tip:'Ab …',why:'Wann 在问时间，ab 表示从几点开始。',check:'答案里有开始时间就能让对方安排早餐。'},
 {cue:78,end:78.86,part:1,tag:'你先提问',de:'das Hobby',zh:'爱好',task:'问对方有什么爱好',tip:'Was ist Ihr …?',why:'礼貌地问“您的”用 Ihr。也可以问闲暇时喜欢做什么。',check:'能让对方说出喜欢的活动就好。'},
 {cue:87.5,line:90,end:91.73,part:1,tag:'听完回答',prev:'Ich fahre gern Rad.',de:'Wie oft machen Sie Sport?',zh:'我喜欢骑车。你多久运动一次？',task:'听出对方在问什么',tip:'… pro Woche.',why:'Wie oft 问频率。想象一周的日历，数一数运动几次。',check:'给次数和时间范围。只说“我喜欢游泳”还没回答多久一次。'},
 {cue:100,end:100.86,part:2,tag:'你先请求',de:'das Wasser',zh:'水',task:'向对方要水',tip:'Kann ich bitte … haben?',why:'听到名词，给它配个动作。一个杯子是 ein Glas。',check:'对方知道要给你什么、给多少吗？'},
 {cue:110,line:114.5,end:116.56,part:2,tag:'回应对方',prev:'Ja, gern. Hier, bitte.',de:'Kann ich bitte den Schlüssel haben?',zh:'好的，给你。可以把钥匙给我吗？',task:'对方现在想拿什么？',tip:'Hier ist … / Tut mir leid, …',why:'听关键词 Schlüssel。能办到就递过去，办不到就说明原因。',check:'对方听得出你能不能把钥匙给他吗？'},
 {cue:124,end:125.63,part:2,tag:'你先请求',de:'Bitten Sie um einen Stift.',zh:'请开口向对方要一支笔。',task:'听要求，主动说一句',tip:'Können Sie mir bitte …?',why:'der Stift 作宾语时用 einen Stift。要一支、借一支都可以。',check:'有具体物品，也明确说出了希望对方做的事吗？'},
 {cue:134,line:137,end:139.4,part:2,tag:'回应对方',prev:'Ja, gern.',de:'Könnten Sie bitte die Tür öffnen?',zh:'好的。可以请你开门吗？',task:'听完决定能不能帮忙',tip:'Ja, natürlich. / Tut mir leid, …',why:'Tür 是门，öffnen 是打开。能帮忙时可以边说边做动作。',check:'听出对方要开门，答应或说明困难都可以。'}
]
const people=[
 {surname:'Beck',digits:'5 0 2 8 9',facts:['Nina Beck · 27 岁','来自 Graz, Österreich','住在 Frankfurt','职业 Köchin','Deutsch · Englisch · 爱好 Schwimmen'],
  tasks:['','','','早餐桌边，问问桌对面的人。','酒店的早餐供应时间为 07:00 - 10:00。','第一次见面，聊聊平时喜欢做的事。','本周运动日是周二和周四。','你手里有空杯，想要一杯水。','钥匙就在你手边，可以递给对方。','你在填表，想借一支笔。','你就站在门边，可以帮忙。'],
  answers:['Ich bin Nina Beck. Ich bin 27 Jahre alt. Ich komme aus Graz in Österreich. Ich wohne in Frankfurt. Ich spreche Deutsch und Englisch. Ich bin Köchin. Ich schwimme gern.','Beck. B - E - C - K.','Fünf, null, zwei, acht, neun.','Was essen Sie zum Frühstück?','Ab sieben Uhr.','Was ist Ihr Hobby?','Zweimal pro Woche.','Kann ich bitte ein Glas Wasser haben?','Ja, hier ist der Schlüssel.','Können Sie mir bitte einen Stift leihen?','Ja, natürlich. Ich mache die Tür auf.']},
 {surname:'Klein',digits:'8 0 6 3 7',facts:['Tom Klein · 34 岁','来自 Wien, Österreich','住在 Köln','职业 Lehrer','Deutsch · Italienisch · 爱好 Radfahren'],
  tasks:['','','','问对方早上最喜欢吃什么。','酒店的早餐供应时间为 08:00 - 11:00。','想知道对方空闲时喜欢做什么。','本周运动日是周一、周三和周日。','你和朋友想要两杯水。','钥匙在 Leo 那里，没法递给对方。','你在前台，想让对方给你一支笔。','门锁上了，你没有钥匙。'],
  answers:['Ich heiße Tom Klein. Ich bin 34 Jahre alt und komme aus Wien in Österreich. Ich wohne in Köln. Ich spreche Deutsch und Italienisch. Ich bin Lehrer. Ich fahre gern Rad.','Klein. K - L - E - I - N.','Acht, null, sechs, drei, sieben.','Was essen Sie morgens am liebsten?','Das Frühstück gibt es ab acht Uhr.','Was machen Sie gern in Ihrer Freizeit?','Ich mache dreimal pro Woche Sport.','Zwei Gläser Wasser, bitte.','Tut mir leid, Leo hat den Schlüssel.','Kann ich bitte einen Stift haben?','Tut mir leid, die Tür ist zu. Ich habe keinen Schlüssel.']}
]
const $=id=>document.getElementById(id),voice=$('voice')
const query=new URLSearchParams(location.search)
const starts=[0,3,7],lasts=[2,6,10],topics=['intro','ask','request']
const titles=['自我介绍','主题问答','请求回应']
const deTitles=['Sich vorstellen','Fragen und Antworten','Um etwas bitten']
let idx=starts[Math.max(0,topics.indexOf(query.get('part')))],person=query.get('set')==='2'?1:0
let muted=query.get('silent')==='1',mode='ready',rate=1,chain=false
let playingStart=0,serial=0,frame=0,partStart=idx,returnMode='',finale=false,pausedTime=0
const heard=new Set(),read=new Set(),shown=new Set()
const qa=()=>turns[idx],who=()=>people[person]
const line=t=>t.line??t.cue
const group=()=>qa().part
const voiceStart=()=>Math.max(0,qa().cue-.14)
const de=s=>'<span lang="de">'+s+'</span>'
const button=(id,txt)=>{$(id).textContent=txt}
const hide=(id,bool)=>{$(id).hidden=bool}
const automatic=()=>$('flow').checked&&!muted
// A tiny, local Blob makes seeks exact even on a static host without byte ranges.
let track=null,trackURL=''
function cacheTrack(){
 if(track)return track
 const cancel=new AbortController()
 const timeout=setTimeout(()=>cancel.abort(),18000)
 track=fetch('session.mp3',{signal:cancel.signal}).then(r=>{
  if(!r.ok)throw Error('Audio unavailable')
  return r.blob()
 }).then(blob=>new Promise((ok,no)=>{
  const loaded=()=>{cleanup();ok(true)},error=()=>{cleanup();no(Error('Audio unavailable'))}
  function cleanup(){voice.removeEventListener('loadedmetadata',loaded);voice.removeEventListener('error',error)}
  voice.addEventListener('loadedmetadata',loaded)
  voice.addEventListener('error',error)
  if(trackURL)URL.revokeObjectURL(trackURL)
  trackURL=URL.createObjectURL(blob);voice.src=trackURL;voice.load()
 })).catch(()=>{track=null;return false}).finally(()=>clearTimeout(timeout))
 return track
}
function silence(){
 serial++;cancelAnimationFrame(frame)
 if(!voice.paused){
  // Some players expose the previous seek after pause, even after the cue
  // has played. Preserve the last position so the next press resumes here.
  const stopped=voice.currentTime
  voice.pause()
  if(voice.readyState>0&&Number.isFinite(stopped))voice.currentTime=stopped
 }
}
function forgetHelp(){
 $('help').open=false;$('answer').open=false;$('spoken').hidden=true
 $('text').setAttribute('aria-expanded','false')
}
function showPrompt(){
 const t=qa(),intro=idx===0
 document.querySelectorAll('#chapters button').forEach((b,i)=>b.setAttribute('aria-current',String(i===group())))
 button('role',deTitles[group()]);button('step',(idx-starts[group()]+1)+' / '+(lasts[group()]-starts[group()]+1))
 button('kind',t.tag);button('task',t.task);button('variant',group()===0?'换个身份':'换个条件')
 $('mission').innerHTML=intro?
  '<div class="facts">'+who().facts.map(f=>'<span>'+f+'</span>').join('')+'</div><p>会说了？试试把七项都串起来。</p>':
  idx===1?'<b>'+de(who().surname)+'</b>':idx===2?'<b>'+who().digits+'</b>':who().tasks[idx]
 $('tip').innerHTML=de(t.tip)+t.why
 $('sample').innerHTML=de(who().answers[idx])+t.check
 $('spoken').innerHTML=(t.prev?de(t.prev)+'<br>':'')+de(t.de)+'<small>'+t.zh+'</small>'
 $('turn').hidden=false;$('done').hidden=true
 forgetHelp()
 if(muted){$('spoken').hidden=false;read.add(idx)}
 refresh()
}
function refresh(){
 const playing=mode==='playing',gap=mode==='gap',pause=mode==='paused',waiting=mode==='waiting'
 const partner=playing&&qa().prev&&playingStart<line(qa())-.4&&voice.currentTime<line(qa())-.16
 if(mode==='done')return
 $('ticket').dataset.mode=mode
 $('partner').dataset.live=playing?'yes':'no'
 button('now',muted?'文字练习':pause?'已暂停':gap||waiting?'轮到你了':finale?'搭档致谢':playing?(partner?'搭档在回答':qa().tag.startsWith('你先')?'听题卡':'听搭档说'):'搭档准备好了')
 button('small',muted?'看德语，想好再接话。':pause?'点继续，接着刚才那句。':waiting?'说完点下方继续。':gap?'留给你开口的时间。':playing?(partner?'听完回答，还有一个问题。':''):(idx===0?'第一次说两句也可以。':'先听，再想怎么接话。'))
 $('sound').setAttribute('aria-pressed',String(muted));button('sound',muted?'开声音':'静音练')
 $('flow').disabled=muted;hide('mode',muted)
 button('how',automatic()?'留出回答时间，也可以提前接话。':'说完再走，想多久都行。')
 const ready=mode==='ready',end=idx===lasts[group()]&&!automatic()
 const advance=idx===10?'说好了，听结尾':end?'说好了，结束这组':turns[idx+1]?.prev?'说好了，听对方回答':'说好了，下一句'
 button('play',muted?(end?'练到这里':'下一句'):pause?'继续播放':playing?'暂停':ready?(idx===0?'听第一句':'听搭档说'):advance)
 hide('pause',!gap);hide('text',muted);hide('slow',muted);hide('repeat',muted||ready)
 $('prev').disabled=idx===starts[group()]&&partStart>=starts[group()]
 if(!muted){$('text').setAttribute('aria-expanded',String(!$('spoken').hidden));button('text',$('spoken').hidden?'原文':'收起原文')}
}
function fail(){
 if(mode==='done'||muted)return
 silence();finale=false;mode='ready';muted=true;$('flow').checked=false
 button('notice','声音暂时加载不了。已切到文字，点「开声音」可以重试。')
 showPrompt()
}
function processPlayback(run){
 if(run!==serial)return
 const now=voice.currentTime
 if(finale){
  if(now>=148.98||voice.ended)return finish()
 }else if(mode==='playing'&&now>=qa().end+.14){
  heard.add(idx)
  if(!chain||!automatic()){
   silence();mode='waiting';refresh();return
  }
  mode='gap';refresh()
 }else if(mode==='gap'){
  const next=turns[idx+1]?.cue??147
  if(now>=next-.18){
   if(idx===10){finale=true;mode='playing';refresh()}
   else{idx++;mode='playing';playingStart=voiceStart();showPrompt()}
  }else button('small','还有 '+Math.ceil(next-now)+' 秒。也可以提前继续。')
 }else if(qa().prev&&mode==='playing'&&now>=line(qa())-.16&&$('now').textContent==='搭档在回答')refresh()
 frame=requestAnimationFrame(()=>processPlayback(run))
}
async function listen(from,speed=1,continuous=automatic(),ending=false){
 if(muted||mode==='done')return
 silence();finale=ending;const run=serial
 chain=continuous;rate=speed;playingStart=from;mode='playing'
 try{
  refresh()
  if(!track||voice.readyState<1){
   button('now','正在准备声音')
   const ready=await cacheTrack()
   if(run!==serial)return
   if(!ready)return fail()
  }
  button('notice','')
  if(from!==null)voice.currentTime=from
  voice.playbackRate=rate
  refresh()
  voice.play().then(()=>{
   if(run!==serial)return
   frame=requestAnimationFrame(()=>processPlayback(run))
  }).catch(err=>{
   if(run!==serial)return
   if(err.name==='NotAllowedError'){
    silence();mode='ready';refresh()
    button('notice','声音已准备好，点一次播放就能开始。')
   }else fail()
  })
 }catch{if(run===serial)fail()}
}
function pause(){
 if(mode!=='playing'&&mode!=='gap')return
 pausedTime=voice.currentTime;returnMode=mode;silence();mode='paused';refresh()
}
function resume(){
 const old=returnMode,start=playingStart
 listen(pausedTime,rate,chain,finale)
 if(mode==='playing'){mode=old;playingStart=start;refresh()}
}
function select(i,reset=false){
 silence();mode='ready';finale=false;idx=i
 if(reset){partStart=i;heard.clear();read.clear();shown.clear()}
 button('notice','')
 showPrompt()
}
function finish(){
 silence();mode='done';finale=false
 $('ticket').dataset.mode='done';$('partner').dataset.live='no'
 button('now','这一组到这里');button('small','不用全部重练。')
 hide('turn',true);hide('done',false);hide('spoken',true)
 button('success',(partStart<starts[group()]?'连续练习':titles[group()])+'结束')
 const cues=new Set([...heard,...read])
 button('summary','这次共练 '+cues.size+' 句，听过 '+heard.size+' 个提示，看了 '+shown.size+' 条示范。')
 button('try',['离开屏幕，再说一次姓名和住处。下次换个身份就好。','记住 Wann 问时间，Wie oft 问频率。试把七点换成八点。','先说明能不能帮忙。能办到就配合动作，办不到就补一句原因。'][group()])
 button('next',group()<2?'练下一组':'换个身份再练')
 button('variant','换个身份')
 $('next').focus({preventScroll:true})
}
function advance(){
 if(idx===10&&!muted)return listen(146.8,1,false,true)
 if(idx===lasts[group()]&&!automatic())return finish()
 if(idx===10)return finish()
 select(idx+1)
 if(!muted)listen(voiceStart())
}
function aid(id){
 if(mode==='done')return
 if(mode==='gap'||mode==='paused'&&returnMode==='gap'){
  silence();mode='waiting'
 }else if(mode==='playing'||mode==='paused')chain=false
 if(!muted)$('flow').checked=false
 if(id==='answer')shown.add(idx)
 refresh()
}
$('play').onclick=()=>{
 if(mode==='playing')return pause()
 if(mode==='paused')return resume()
 if(muted||mode==='waiting'||mode==='gap')return advance()
 if(mode==='ready')listen(voiceStart())
}
$('pause').onclick=pause
$('repeat').onclick=()=>listen(voiceStart(),1,false)
$('slow').onclick=()=>listen(Math.max(0,line(qa())-.14),.8,false)
$('text').onclick=()=>{
 $('spoken').hidden=!$('spoken').hidden
 if(!$('spoken').hidden){read.add(idx);aid('text')}
 refresh()
}
$('prev').onclick=()=>{if(idx>0)select(idx-1)}
$('flow').onchange=()=>{
 if(!automatic()&&(mode==='gap'||mode==='paused'&&returnMode==='gap')){silence();mode='waiting'}
 chain=automatic();refresh()
}
$('sound').onclick=()=>{
 muted=!muted;$('flow').checked=false
 if(mode==='done'){
  $('sound').setAttribute('aria-pressed',String(muted))
  button('sound',muted?'开声音':'静音练')
  button('notice','');return
 }
 select(idx)
}
$('variant').onclick=()=>{
 person=1-person;select(idx)
}
for(const id of ['help','answer']){
 const box=$(id)
 box.querySelector('summary').addEventListener('click',()=>{if(!box.open)aid(id)})
}
for(const btn of document.querySelectorAll('#chapters button'))btn.onclick=()=>select(+btn.dataset.start,true)
$('next').onclick=()=>{
 if(group()===2)person=1-person
 select(starts[(group()+1)%3],true)
}
$('goBack').onclick=()=>select(idx)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
window.addEventListener('pagehide',pause)
voice.onerror=()=>{track=null;if(mode==='playing')fail()}
if(!muted)cacheTrack()
select(idx,true)
