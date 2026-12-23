import {db,save} from '../store.js'
import {planButton,close,modal,esc,icon,$,toast} from '../ui.js'
import {speak,stop,endMic} from '../sound.js'
import {words,groups} from '../words.js'
import {coverage} from '../coverage.js'
import {review,library} from '../study.js'
import {home} from '../home.js'
import {exam} from '../course.js'
import {session,readable} from './play.js'
import {tag,queue,scheduledReview,clean,recap,pacing,markEvidence,ruleName,badges,int2} from './model.js'
import {chat} from './neighbors.js'
import {lookup} from './lookup.js'
import {stages,plans,chapters,sources,topics,readingPath} from './curriculum.js'
import {job,passenger} from './extra.js'
import {craft} from './drills.js'
const bt=(id,text,css='light')=>'<button data-hub="'+id+'" class="'+css+'">'+text+'</button>'
const row=t=>'<div class="rLine">'+t+'</div>'
const small=t=>'<p class="hint">'+t+'</p>'
const card=t=>'<article class="note2">'+t+'</article>'
const talk=(id,s)=>db.mute?'<span class="deSample" lang="de">'+esc(s)+'</span>':bt(id,icon('sound')+'<span lang="de">'+esc(s)+'</span>','listenWord')
const stopAll=()=>{stop();endMic()}
const head=(i,title)=>'<div class="rideMeta"><span>'+i+'</span></div><h3>'+esc(title)+'</h3>'
const dueText=ms=>{let d=(ms-Date.now())/3600000;return d<=0?'已到期':d<1?'约 '+Math.ceil(d*60)+' 分钟后':d<=24?'约 '+Math.ceil(d)+' 小时后':'约 '+Math.ceil(d/24)+' 天后'}
const taskName=t=>t.variant==='editing'?'改稿':t.kind==='job'?'换位判断':t.kind==='hear'?'听指令':t.kind==='reply'?'听一句接话':'换场景表达'
const link=(id,txt)=>'<a href="'+sources[id]+'" rel="noopener noreferrer" target="_blank">'+txt+'</a>'
export function hub({get,p,choose,open}){
 let noteDay,practice,backTo,stage,results=[],nick=0
 const current=()=>noteDay||get().day
 const toHub=(name,body,cleanup=stopAll)=>{
  modal(name,'<div class="guide2">'+body+'</div>',cleanup)
 }
 const dayOf=k=>Math.max(1,Math.min(30,+k||get().day))
 function guide(){
  toHub('从第一句开始',head('TAG '+int2(get().day),plans[get().day-1].goal)+
   card('<b>先听，再做一件事</b><p>点场景里的人或下方播放键。黄箭头是你，点地面走动，点路人打招呼。不会时看原文或用词块。选错后会有提示，最多试两次就可往下走。</p>')+
   card('<b>把德语说给人听</b><p>开口后回听，或打字核对。意思对、说法不同，可以对照示范自评。静音时改用字幕。录音留在本页，离开练习即清除。</p>')+
   card('<b>轮到你决定</b><p>替店员接单、替房东看条件，找一句差一点就对的回复。之后换个场景，试着不用帮助自己说。</p>')+
   row(bt('back','继续游戏','primary')+bt('pace','调难度')+bt('day','看 30 天路线')+bt('plan','我的 A1'))+
   small('剧情章代表经历过这一天。看过解法或请人代办会显示「同行」，自己完成每个决定才能得到独立星。复习本另外记录独立作答、用过的帮助和隔日表现。公司电脑与手机间切换时，用存档按钮导出、导入加密文件。')+
   '<details><summary>学习范围与资料</summary>'+refs()+'</details>')
 }
 function refs(){
  return '<p>面向成人 Start Deutsch 1。以考试目标和样卷选题，教材作为练习顺序及讲解参考。角色和情节均为虚构，考题为原创练习。</p><p>'+
   link('goals','考试目标')+'　'+link('list','官方词表')+'　'+link('guide','官方样卷')+'　'+link('test','试听官方材料')+'</p>'+
   small('教材页码按印刷页。《走遍德国 初级 1》以 10 课的场景为线索。《德语语法 活学活用 A1–B1》只选本任务需要的部分。高阶章只取常用整句或识别线索。')+
   '<a href="https://github.com/tyreeren-dev/frankfurt-30/blob/main/curriculum.md" target="_blank" rel="noopener">课程对照与练习设计</a>'
 }
 function pause(){
  const g=get()
  const day=g.day
  document.documentElement.dataset.gaState='paused'
  toHub('先休息一下',head('第 '+day+' 天 · 已暂停',plans[day-1].goal)+
   small('已停下声音，保留本步。继续后可以重听这一句。')+
   row('<button class="primary" data-hub="back" data-ga-ui="resume">继续练习</button>')+
   small('换题重开会清掉今天进行中的回答。已收集的纪念章和复习记录保留。')+
   '<div class="rLine resetRow"><button class="light" data-hub="reset" data-ga-ui="reset">今天换题重开</button></div>'+
   small('键盘操作　Enter 听第一条留言 · Esc 暂停或继续 · 暂停时 R 重开当天。'),
   ()=>{
    if(document.documentElement.dataset.gaState==='paused')document.documentElement.dataset.gaState=g.done!=='playing'?'ended':day===1&&!g.step&&!g.state.started&&!db.mute&&!g.state.text?'ready':'playing'
   })
 }
 function pace(){
  const g=get(),x=p()
  toHub('你的上课速度',small('自动模式会跟着你的表现调整。切换难度会保留当前题目。')+
   ['auto','guide','rush'].map((k,i)=>bt('set-'+k,'<b>'+pacing[k]+'</b><span>'+['首遍听懂就增加干扰信息，卡住时给词块。','听得慢一点，表达时先展开词块。','先听原速，优先给有旧信息或否定的任务。'][i]+'</span>','paceRow '+(x.pace===k?'selected':''))).join('')+
   row(bt('back','继续','primary')+bt('classic',g.day===1?'完整赶车':'原版场景')+bt('instructions','怎么玩','tiny'))+
   small('哪一档都可以打开技巧和示范。不会因为连续完成天数、重玩次数或答题速度扣分。'))
 }
 function set(k){
  const g=get(),s=g.state
  if(!Object.hasOwn(pacing,k))return
  p().pace=k
  if(s&&g.done==='playing'){
   s.speed=k==='guide'?0:k==='rush'?2:1
   if(k==='guide'&&s.key==='talk'){s.tiles=s.built=s.aid=true}
   if(k==='rush')s.tiles=false
  }
  save();close();choose(g.day);toast('已切换 · '+pacing[k])
 }
 function map(ix=Math.floor((get().day-1)/5)){
  stage=Math.max(0,Math.min(5,ix))
  const g=get(),x=p(),n=Object.keys(x.done).length,group=plans.slice(stage*5,stage*5+5)
  const count=i=>Object.keys(x.done).map(Number).filter(n=>n>i*5&&n<=i*5+5).length
  const pending=plans.find(z=>!x.done[z.day])
  const now=queue(x).length
  toHub('在法兰克福的 30 天','<div class="rideMeta">新主线 '+n+' / 30　·　共 '+db.bag.length+' 枚纪念章</div>'+
   '<div class="stages">'+stages.map((z,i)=>bt('stage-'+i,'<span>第 '+(i+1)+' 章</span><i>'+count(i)+' / 5</i>','chIndex '+(i===stage?'selected':''))).join('')+'</div>'+
   '<h3>'+stages[stage][0]+'</h3>'+small(stages[stage][1])+
   '<div class="mapList">'+group.map(t=>{
    const me=t.day===g.day&&g.road,now=me?g:db.runs?.['road'+t.day],finished=!!x.done[t.day]
    return bt('visit-'+t.day,'<b>'+int2(t.day)+'</b><div>'+esc(tag(t.day))+'<small>'+esc(t.goal)+'</small></div><span>'+(finished?x.done[t.day].best===2?'★ 独立':x.done[t.day].best===1?'✓ 完成':'✓ 同行':me?'这里':now?'继续':'→')+'</span>','mapStop '+(me?'here ':'')+(finished?'done':''))
   }).join('')+'</div>'+row(bt('test-'+stage,'本章考场任务','primary')+bt('call-'+stage,icon('mail')+'街坊来电'+([0,1].some(n=>x.calls?.[stage+'-'+n])?' ✓':''))+bt('classic',g.day===1?'完整赶车':'切换到原版')+bt('pace','调难度','tiny'))+
   row(bt('plan','我的 A1 · 练什么')+(pending&&pending.day!==g.day?bt('visit-'+pending.day,'接着玩第 '+pending.day+' 天','tiny'):'')+(now?bt('review','复习到期 '+now+' 项','tiny'):'')+bt('instructions','学习说明','tiny'))+
   small('每章五天。可以跨天，自动保留草稿。同行表示有人帮你解决了难点，独立表示整趟没用额外帮助。保留最好的一次，随时可以去下一天。'))
 }
 function classic(){
  const g=get(),resume=db.runs?.[g.day]
  toHub('另一条路线',head('TAG '+int2(g.day),g.day===1?'完整赶车 · 9 步':'原版 · '+tag(g.day))+
   small('两条路线分开保存。点原版顶部的「新主线」就能回到这里。')+
   card(g.day===1?'整段语音、单程或往返、清点零钱、选车次、临时换站台、问时间和通知同事。原版可以在跟练和限时挑战间切换。':'旧版会保留当天的完整对话和场景委托，使用原来的手册与错题本。')+
   row(bt('old-'+g.day,resume?'继续原版进度':'进入原版','primary')+bt('back','留在新主线')))
 }
 function bag(){
  toHub('通勤包',row(bt('home','去家里布置','primary')+bt('album',icon('mail')+'来电簿')+bt('day','行程')+bt('classic','原版任务'))+
   '<h3>纪念章 · '+db.bag.length+' / 30</h3>'+
   (db.bag.length?'<div class="stampGrid">'+db.bag.map(s=>'<span>'+icon('ticket')+esc(s)+'</span>').join('')+'</div>':small('做完今天的车站任务，收下第一张车票。'))+
   small('一份纪念章只收一次。新旧主线共用住处、家具和街坊委托。'))
 }
 function note(day=get().day){
  noteDay=day
  const k=plans[day-1],set=k.anchors.map(t=>words.find(w=>w.de===t)),u=groups[k.topic],entries=coverage.filter(z=>z.day===day)
  const hello=chat[day-1]
  const anchors=set.map((w,i)=>'<div class="vWord">'+talk('word-'+i,w.de)+'<span>'+esc(w.zh)+(lookup(w.de)?'<small>'+esc(lookup(w.de))+'</small>':'')+'</span></div>').join('')
  const refsText=k.refs.map(n=>{const [page,z,higher]=chapters[n];return '<li>§'+n+'　'+esc(z)+' · p.'+page+(higher?' <small>只学本句</small>':'')+'</li>'}).join('')
  toHub('随身笔记 · 第 '+day+' 天',head(k.area+'　·　'+esc(tag(day)),k.goal)+
   card('<b>今天只先记住这一招</b><p>'+esc(k.tip)+'</p>'+talk('phrase',k.sample)+small(esc(k.ear)))+
   row(bt('pattern','变一句','primary')+bt('reverse','换位接单')+bt('follow','听一句接话'))+
   '<details><summary>多练一步 · 改稿和表达</summary>'+row(bt('edit','帮忙改一句')+bt('transfer','独立说一句'))+small('核对这一句话能否让对方按要求办事。主动说一句时先别开词块。')+'</details>'+
   '<details><summary>街坊说 · '+esc(hello.de)+'</summary>'+talk('chat-0',hello.de)+small(esc(hello.zh)+' 先答一句，想好再听。')+'<details><summary>可以怎么回</summary>'+talk('chat-1',hello.reply)+small(esc(hello.meaning))+'</details></details>'+
   '<h3>先会这 5 个</h3>'+anchors+
   row(bt('pack','听词与回想','primary')+bt('plan','我的 A1')+bt('ear','听辨站 · 数字和拼名')+bt('library','完整词卡和考点'))+
   '<details><summary>专题 · '+esc(topics[k.topic])+'　'+esc(u.name)+'</summary>'+small(esc(u.hint))+u.items.map(([w,z],i)=>'<div class="vWord">'+talk('list-'+i,w)+'<span>'+esc(z)+'</span></div>').join('')+'</details>'+
   '<details><summary>对照课本 · 第 '+k.unit+' 课　p.'+k.pages+'</summary><p>《走遍德国 初级 1》学生用书，第 '+k.unit+' 课，印刷页 '+k.pages+'。</p>'+card(esc(readingPath[day-1]))+'<p>《德语语法 活学活用》选读</p><ul>'+refsText+'</ul>'+small('章节按编号列出。标有「只学本句」的高阶章可以跳过整章练习。')+refs()+'</details>'+
   '<details><summary>今日考点 · '+entries.length+' 项</summary>'+entries.map((f,i)=>card('<b>'+esc(f.category)+' · '+esc(f.name)+'</b><p>'+esc(f.note)+'</p>'+talk('skill-'+i,f.de)+small(esc(f.zh)))).join('')+'</details>'+
   row((day>1?bt('note-'+(day-1),'← 前一天','tiny'):'')+bt('back','回到游戏','tiny')+(day<30?bt('note-'+(day+1),'后一天 →','tiny'):'')))
 }
 function showProof(){
  const g=get(),list=g.proof
  const body=list.map((a,i)=>{
   const audible=a.listen
   const signal=audible?'<div lang="de" class="heardClue">'+audible.split.map((bit,j)=>audible.keys.includes(j)?'<mark>'+esc(bit)+'</mark>':esc(bit)).join(' ')+'</div>':
    a.note?'<div lang="de" class="heardClue">'+esc(a.note).replaceAll('／','<br>')+'</div>':''
   const phrases=audible?bt('line-'+i,icon('play')+'整句','tiny')+
     audible.keys.map(j=>bt('line-'+i+'-'+j,icon('play')+(audible.keys.length===1?'关键处':'第 '+(j+1)+' 段'),'tiny')).join(''):
     a.spoken?bt('line-'+i,icon('play')+'听一种说法','tiny'):''
   return card(head(ruleName(a.key)+' · '+badges[a.mark],a.goal)+(a.spoken?'参考说法　':'')+'<b lang="de">'+esc(a.answer)+'</b>'+(a.reading?'　<span lang="de">'+esc(a.reading)+'</span>':'')+signal+
     (!db.mute&&phrases?row(phrases):'')+
     '<p>'+(a.focus?'<b>'+esc(a.focus)+'</b> · ':'')+esc(a.hint)+'</p>')
  })
  if(g.done==='lost')body.reverse()
  toHub('回看第 '+g.day+' 天',small('绿色标出决定答案的那一段。可以只听关键处，再听整句。回放不影响成绩。')+body.join('')+
   row(bt('review','复习安排','primary')+bt('tools','课本与单词')+bt('back','回到游戏','tiny')))
 }
 function afterAudio(i,j,el){
  const a=get().proof?.[i]
  if(!a||db.mute)return
  if(a.spoken)return speak(a.answer,0,.95,el)
  if(!a.listen)return
  return speak(j===undefined?a.listen.split.join(' '):a.listen.split[+j],a.v,j===undefined?1:.9,el)
 }
 function revisions(){
  const log=p(),due=queue(log),all=Object.values(log.skills).sort((a,b)=>a.due-b.due)
  const names=['听懂','读懂','自主表达'],filters=[t=>['arrival','listen'].includes(t.key),t=>t.key==='job',t=>['talk','reply'].includes(t.key)]
  const status=filters.map((f,i)=>{
   const list=all.filter(f)
   return '<div class="rStat"><b>'+names[i]+'</b><span>'+list.filter(z=>z.level>=2).length+' / '+list.length+' 独立</span><span>'+list.filter(z=>z.level>=3).length+' 隔日</span></div>'
  }).join('')
  const why={oralHelp:'上次对照过示范，先自己说，再核对',micHelp:'回听过自己的录音，试着少看一次提示',slow:'上次用了慢放，再试一段原速的',part:'上次拆开听了，这次先听一整句',quiet:'上次开了字幕，试着只听声音',early:'上次没听完，这次听完再动手',build:'上次拼过词块，这次先开口',oral:'上次是自评，试写一句核对',mic:'上次是自评，换个情境再开口',model:'上次看了示范，这次先尝试',miss:'上次有点难，给自己一次新机会',pass:'上次留到以后练习'}
  const outcome=all.map(r=>'<li><div><b>'+int2(r.day)+'　'+ruleName(r.key)+'</b><small>'+esc((r.focus?r.focus+' · ':'')+(why[r.mode]||badges[r.mode]))+'</small></div><span>'+dueText(r.due)+'</span></li>').join('')
  const free=due.length===0
  const own=log.recent.filter(a=>['oral','oralHelp','mic','micHelp','asr'].includes(a.mark)).length
  toHub('复习 · 换个场景',head('新主线 · '+all.length+' 个练过的目标',free?'现在没有到期的任务':due.length+' 项到期，先练 '+Math.min(3,due.length)+' 项')+
   small(free?'今天可以往前走。想再练手，就用一句话应付新情况。':'先练上次用过帮助的地方。一轮最多 3 题，同一题不会反复出现。')+
   row((free?bt('back','继续剧情','primary')+bt('transfer','换句话说'):bt('due','开始这一轮','primary')+bt('back','继续剧情'))+bt('pack','复习词汇')+bt('plan','我的 A1'))+
   '<div class="rStats">'+status+'</div>'+small('分母是练过的目标。独立表示曾靠自己完成，主动跳过不会抹去已有记录。隔日至少相隔 20 小时，在不同材料上再次独立完成。最近 '+log.recent.length+' 次里，录音、自评或转写 '+own+' 次。')+
   '<details '+(due.length?'open':'')+'><summary>下次练什么</summary>'+(all.length?'<ul class="agenda">'+outcome+'</ul>':small('先完成任一剧情任务。'))+'</details>'+
   '<details><summary>怎么安排复习</summary>'+small('需要帮助时，约 6 小时后安排新情境。独立完成后通常隔 1、3、7、14 天再遇见。先独自开口再自评，也按此间隔另记，不算客观得分。刷同一道题不会升级。多次正常语速重听可以计听懂，开原文和慢放另记。')+'</details>'+
   row(bt('legacy','原版与手册错题 · '+db.mistakes.length,'tiny')+bt('tools','随身笔记','tiny')+bt('bench','考场练习','tiny')))
 }
 function play(list,back){
  backTo=back;results=[]
  function display(){
   const i=results.length,next=list[i]
   if(!next){return toHub('练到这里就好','<h3>本轮 '+i+' 项，独立完成 '+results.filter(x=>clean(x.mark)).length+' 项</h3>'+
    results.map((z,i)=>card('<b>'+esc(z.goal)+'</b><p>'+(z.spoken?'参考说法　':'')+esc(z.answer)+'</p>'+small(badges[z.mark]+' · '+esc(z.hint))+
     (z.passenger&&!db.mute?row(bt('passenger-'+i,icon('sound')+'听乘客怎么说')):''))).join('')+
    row(planButton(p())+bt('back','回到剧情',p().minutes?'light':'primary')+bt('return','返回'+(back==='review'?'复习':'笔记'))))}
   const {day,key,t,s}=next
   s.source=back==='review'?'review':'optional'
   let controller
   const panel=++nick
   toHub('第 '+day+' 天 · '+taskName(t),'<div id="round" class="ride round"></div>',()=>controller?.back())
   controller=session({root:$('#round'),t,s,seed:get().seed+day+i+panel,day,step:i,count:list.length,practice:true,active:()=>panel===nick&&$('#panel').open,finish:(mark)=>{
    markEvidence(p(),day,key,t,s,mark)
    results.push({goal:t.goal,spoken:!['hear','job'].includes(t.kind),passenger:t.passenger?t.de:null,answer:readable(t),mark,hint:t.kind==='job'?t.explain:t.tip})
    save();display()
   }})
   practice=controller
  }
  display()
 }
 function solo(id){
  const d=current(),r=p().skills[d+':job'],key=id==='transfer'?'talk':id==='follow'?'reply':'job'
  if(key!=='job')return play([{day:d,key,...recap(p(),d,key)}],'tools')
  const ix=id==='edit'?(r?.lastIndex===1?2:1):id==='reverse'&&r?.lastIndex===0?2:0
  const t=id==='reverse'&&d===1?passenger(get().seed,r?.seen||0):ix===0?job(d):craft(d,ix-1)
  play([{day:d,key,t,s:{key,index:t.passenger?0:ix,tries:0,speed:1}}],'tools')
 }
 function upcoming(recommend=false){
  const list=recommend?scheduledReview(p(),db.mute):queue(p()),batch=[]
  for(const r of list){
   const same=batch.find(s=>s.key===r.key&&s.day===r.day)
   if(!same)batch.push({day:r.day,key:r.key,...recap(p(),r.day,r.key,batch.length)})
   if(batch.length===3)break
  }
  if(batch.length)play(batch,'review')
  else revisions()
 }
 const sound=(k,i,el)=>{
  const day=current(),z=plans[day-1]
  const term=k==='phrase'?z.sample:k==='word'?z.anchors[i]:k==='list'?groups[z.topic].items[i][0]:coverage.filter(w=>w.day===day)[i].de
  if(!db.mute)speak(term,0,.92,el)
 }
 function send(id,el){
  const [k,n,arg]=id.split('-'),i=+n
  nick++
  switch(k){
   case 'back':return close()
   case 'pause':return pause()
   case 'reset':{
    const g=get(),started=g.step||g.state?.value||g.state?.picked?.length||g.state?.cash?.length||g.state?.tries
    if(!started)return choose(g.day,true,true)
    return toHub('更换今天的任务？',small('这会放下今天尚未完成的回答。已做过的练习记录会保留。')+
     row(bt('back','继续刚才这一步','primary')+bt('replaceDay','确定重开')))
   }
   case 'replaceDay':return choose(get().day,true,true)
   case 'return':return backTo==='review'?revisions():note(current())
   case 'pace':return pace()
   case 'set':return set(n)
   case 'day':return map()
   case 'visit':return choose(dayOf(i))
   case 'old':return choose(dayOf(i),false)
   case 'classic':return classic()
   case 'stage':return map(i)
   case 'bag':return bag()
   case 'home':return home()
   case 'tools':case 'daily':case 'book':return note()
   case 'note':return note(dayOf(i))
   case 'legacy':return review()
   case 'review':return revisions()
   case 'library':return library(current())
   case 'instructions':return guide()
   case 'edit':case 'reverse':case 'transfer':case 'follow':return solo(k)
   case 'word':case 'phrase':case 'list':case 'skill':return sound(k,i,el)
   case 'passenger':if(!db.mute&&results[i]?.passenger)return speak(results[i].passenger,0,.95,el);return
   case 'chat':{
    const line=chat[current()-1]
    if(!db.mute)speak(i?line.reply:line.de,i?0:line.v,.97,el)
    return
   }
   case 'debrief':return showProof()
   case 'line':return afterAudio(i,arg,el)
   case 'due':return upcoming()
   case 'check':return upcoming(true)
   case 'minutes':
    if([0,5,15,30].includes(i)){p().minutes=i;save();return load('passport',get().day,get())}
    return
   case 'scan':return load('scan',dayOf(i))
   case 'mix':return load('lexicon',dayOf(i),'mix')
   case 'fresh':return load('lexicon',dayOf(i),'focus')
   case 'change':return load('transform',dayOf(i))
   case 'pattern':return load('transform',current())
   case 'plan':noteDay=get().day;return load('passport',get().day,get())
   case 'call':return load('phone',i)
   case 'album':return load('phone',0,'album')
   case 'part':return load('training',i,{part:+arg})
   case 'listen':return load('ear',current(),'ear:'+i)
   case 'words':return load('lexicon',current(),'due')
   case 'ear':case 'abc':return load('ear',current(),k)
   case 'pack':return load('lexicon',current())
   case 'file':case 'bench':case 'test':return load('training',k==='test'?i:Math.floor((get().day-1)/5),k)
   case 'exam':return exam()
  }
 }
 async function load(which,d,mode){
  const id=++nick,wasOpen=$('#panel').open,scene=get(),step=scene.step,status=scene.done
  try{
   const module=which==='scan'?await import('./scan.js'):which==='phone'?await import('./phone.js'):which==='transform'?await import('./transform.js'):which==='passport'?await import('./passport.js'):which==='training'?await import('./training.js'):which==='ear'?await import('./ear.js'):await import('./lexicon.js')
   if(id===nick&&wasOpen===$('#panel').open&&get()===scene&&scene.done===status&&scene.step===step)module.launch({d,mode,p:p(),back:send,exam})
  }catch(e){
   console.error(e);toast('这部分暂时无法加载，请检查网络后再试。')
  }
 }
 document.addEventListener('click',e=>{
  const el=e.target.closest('[data-hub]')
  if(el){e.stopPropagation();send(el.dataset.hub,el)}
 })
 return (id,el)=>{noteDay=get().day;return send(id,el)}
}
