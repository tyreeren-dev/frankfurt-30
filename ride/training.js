import {db,save} from '../store.js'
import {planButton,esc,icon,$,modal,close,bars,toast} from '../ui.js'
import {speak,stop,chime,recorder,endMic} from '../sound.js'
import {picture} from '../exam/exam.js'
import {sources} from './curriculum.js'
import {lettersBar} from './keypad.js'
import {jury,unseenJury} from './jury.js'
import {chapterNames,labels,sections,sectionsByPart,soundTests,readingTests,messages,forms,oral,countWords,valid} from './bench.js'
const label=['短对话三选一 · 两遍','公共广播判断 · 一遍','电话留言三选一 · 两遍','短消息判断','需求匹配广告','告示判断','五个字段','三项内容和称呼落款','介绍、拼读、报数字','主题提问和回答','提出请求和回应']
const skills=['听力','阅读','写作','口语']
const b=(id,txt,c='light',disabled=false)=>'<button data-mini="'+id+'" class="'+c+'" '+(disabled?'disabled':'')+'>'+txt+'</button>'
const row=t=>'<div class="rLine">'+t+'</div>'
const sum=a=>a.reduce((x,y)=>x+y,0)
const lb=t=>esc(t).replaceAll('\n','<br>')
const paper=(t,css='')=>'<article lang="de" class="note2 '+css+'">'+t+'</article>'
const sub=t=>'<p class="hint">'+t+'</p>'
const tag=t=>'<div class="rideMeta"><span>'+t+'</span></div>'
const fold=(title,contents)=>'<details><summary>'+title+'</summary>'+contents+'</details>'
const sec=z=>sectionsByPart[z]
const num=z=>z-[0,3,6,8][sec(z)]+1
const partName=z=>sections[sec(z)]+' · Teil '+num(z)
const pLabel=['未完成','部分','完整']
const demo=(key,t)=>db.mute?'':b(key,icon('play')+t,'tiny')
const notice='点播放开始。超出建议播次、慢放或看过原文，单独记为辅助练习。'
export function launch({d,mode,p,back,exam}){
 let unit=d,part=0,active=0,s={},self='',heardSelf=false
 const store=p.lab??={history:{},notes:{},recent:[]}
 const ref=(id=part,j=unit)=>j+'-'+id
 const history=(i,j=unit)=>store.history[ref(i,j)]
 const count=j=>labels.filter((_,i)=>history(i,j)).length
 const hints=()=>s.help?'<small>本次用过帮助</small>':''
 function leave(){
  active++;stop();endMic()
 }
 function stage(title,txt,run){
  modal(title,'<div id="lab" class="guide2">'+txt+'</div>',leave)
  const root=$('#lab')
  const token=++active
  root.onclick=e=>{
   const el=e.target.closest('button[data-mini]')
   if(!el||!root.contains(el))return
   e.stopPropagation()
   const k=el.dataset.mini
   if(k==='overview')return list()
   if(k==='home')return landing()
   if(k==='return')return close()
   if(k==='mock')return exam()
   if(k==='ear'||k==='abc')return back(k)
   if(k==='next')return after()
   if(k==='start')return start(part)
   if(k==='listener')return listener()
   if(k.startsWith('earrole:'))return listener(jury[Number(k.split(':')[1])])
   if(k.startsWith('play:'))return start(Number(k.slice(5)))
   if(k.startsWith('unit:')){unit=+k.slice(5);return list()}
   run?.(k,el,token)
  }
  return token
 }
 function note(){
  const x=store.notes[ref()]??={}
  return x
 }
 function log(mark,score,max,help=false){
  const old=history(part)
  const item={mark,score,max,help,unit,part,at:Date.now(),n:1+(old?.n||0)}
  store.history[ref()]=item
  store.recent.push(item)
  store.recent=store.recent.slice(-66)
  save()
 }
 function choose(){
  return '<div class="miniUnits">'+chapterNames.map((_,j)=>b('unit:'+j,'第 '+(j+1)+' 章<small>'+count(j)+' / 11</small>','chIndex '+(unit===j?'selected':''))).join('')+'</div>'
 }
 function intro(i){
  return tag('第 '+(unit+1)+' 章　·　'+partName(i))+'<h3>'+label[i]+'</h3>'
 }
 function listener(item=unseenJury(store.listener||{},unit)){
  if(!item)return list()
  const {goal,prompt,index,pair,why,id}=item
  const seen=store.listener?.[id]
  let shown=false
  const tile=i=>paper('<b>'+['A','B'][i]+'　'+esc(pair[i])+'</b>'+
    row(demo('say:'+i,'听 '+['A','B'][i])+b('select:'+i,'选 '+['A','B'][i],'light choosePeer')),'peer')
  stage('换你当考官',tag('第 '+(item.unit+1)+' 章　·　'+partName(item.part))+
    '<h3>'+esc(goal)+'</h3>'+paper(esc(prompt)+demo('say:2','听要求'),'peerPrompt')+
    '<div id="peers">'+tile(0)+tile(1)+'</div><div id="judgeResult" role="status">'+
    sub('两句话都可能语法正确。只看哪一句完成了此处的任务。'+(seen?'你已练过这组。':''))+
    row(b('play:'+item.part,'跳过，直接开口','tiny')+b('home','备考首页','tiny'))+'</div>',
    (k,el)=>{
     if(k==='turns'&&shown){unit=item.unit;return start(item.part)}
     const j=Number(k.split(':')[1])
     if(k.startsWith('say:'))return speak(j===2?prompt:pair[j],j===2?1:j,1,el)
     if(!k.startsWith('select:')||shown)return
     stop();shown=true
     const correct=j===index
     ;(store.listener??={})[id]={at:Date.now(),correct}
     save()
     const root=$('#lab')
     root.querySelectorAll('.peer').forEach((node,z)=>{
      node.classList.add(index===z?'peerMatch':'peerMiss')
      const pick=node.querySelector('.choosePeer')
      pick.disabled=true;pick.textContent=index===z?'任务完成':'这里不合适'
     })
     const dest=$('#judgeResult')
     dest.innerHTML='<div class="labReason"><b>'+(correct?'判断正确。':'这次选 '+['A','B'][index]+' 更合适。')+'</b> '+esc(why)+'</div>'+
      sub('这次只练判断，不计入口语表现。换一张卡，自己试着说。')+
      row(b('turns','换我来 · 新情境','primary')+b('home','备考首页','tiny'))
     dest.scrollIntoView({block:'nearest'})
    })
 }
 function landing(){
  const taken=db.exam?.seen?.length||0,done=Object.keys(store.history).length
  const recent=store.recent.filter(z=>z.score<z.max||z.help).slice(-1)[0]
  const fallback=labels.findIndex((_,z)=>!history(z))
  const focus=recent&&recent.unit===unit&&!history(recent.part,unit+1)&&unit<5?[unit+1,recent.part]:[unit,fallback>=0?fallback:0]
  const next=focus[0]===unit?'继续第 '+(unit+1)+' 章':'换个场景'
  stage('歌德成人 A1 · 备考',tag('分项练习　·　'+done+' / 66')+
   '<h3>先熟悉题型，保留陌生卷</h3>'+sub('每章 11 个短任务。可以先听一段，也可以直接做写作或口语。分项练习不会打开整套卷。')+
   row(b('recommended',next+' · '+labels[focus[1]],'primary')+b('overview','选题型'))+
   '<div class="skillNav">'+skills.map((k,j)=>b('play:'+([0,3,6,8][j]),'<b>'+k+'</b><small>'+sections[j]+'</small>','skillQuick')).join('')+'</div>'+
   '<a class="duoLink" href="./partner/'+(db.mute?'?silent=1':'')+'" target="_blank" rel="noopener noreferrer"><b>口语搭档</b><span>'+(db.mute?'静音接话':'逐句听，等你说完')+'</span>'+icon('next')+'</a>'+
   paper('<b>整套模拟考</b>'+sub('听约 20 分钟，读写合用 45 分钟，口试约 15 分钟。已打开 '+taken+' 套。整卷限时首考用于检查连续两套达到 75 分的个人目标。')+
    row(b('mock','进入整卷大厅','light')))+
   row(b('ear','听辨站 · 时间、数字、价格')+b('abc','字母与拼名')+
    (unseenJury(store.listener||{},unit)?b('listener','换你当考官 · 口语'):'') )+
   fold('评分与正式考试资料','<p>每项原始分 15 分。正式考试须参加全部部分，总成绩达到 60 分。游戏的写作短文和口语按示例自评。建议结合官方真人录音再测一次。</p>'+
    '<p><a href="'+sources.guide+'" target="_blank" rel="noopener">官方样卷</a>　<a href="'+sources.test+'" target="_blank" rel="noopener">真人听力与口试示例</a>　<a href="'+sources.score+'" target="_blank" rel="noopener">考试信息</a></p>')+
   row(b('return','回到剧情','tiny')),k=>{if(k==='recommended'){unit=focus[0];start(focus[1])}})
 }
 function list(){
  const rows=sections.map((name,n)=>'<h3>'+name+' · '+skills[n]+'</h3>'+labels.map((t,i)=>{
   if(sec(i)!==n)return ''
   const y=history(i)
   const state=y?(y.help?'辅助 · ':'')+y.mark+(y.max>1?' '+y.score+'/'+y.max:''):store.notes[ref(i)]?'草稿':'→'
   return b('play:'+i,'<b>'+num(i)+'</b><div>'+t+'<small>'+label[i]+'</small></div><span>'+esc(state)+'</span>','mapStop '+(y?'done':''))
  }).join('')).join('')
  stage('分项练习 · '+chapterNames[unit],choose()+sub('每项是一段小练习。记录的是最近一次表现，不折算成模考分数。')+rows+
   fold('换你当考官 · 先判断再开口',sub('两个人说得都很流利。哪一个真正解决了问题？')+
    row(jury.filter(x=>x.unit===unit).map((x,j)=>b('earrole:'+x.id,['介绍自己','主题问答','提出请求'][j]+(store.listener?.[x.id]?' · 练过':''))).join('')))+
   row(b('return','回到剧情','primary')+b('mock','整卷大厅')+b('home','备考首页','tiny')))
 }
 function after(){
  if(part>=10)return list()
  start(part+1)
 }
 function endBar(){
  return row(planButton(p)+b('next',part===10?'回到本章':'下一项 · '+labels[part+1],p.minutes?'light':'primary')+b('overview','选题型')+b('return','结束练习','tiny'))
 }
 const footer=()=>row(b('overview','选题型','tiny')+b('return','回到剧情','tiny'))
 function start(i){
  part=i;s={help:false,played:0,slow:false,show:false,busy:false,sub:0,rated:[],misses:0};self='';heardSelf=false
  if(i<6)return objective()
  if(i===6)return fill()
  if(i===7)return screen()
  return answer()
 }
 function explain(x){
  return '<div class="labReason"><b>线索</b>　'+esc(x.why)+'</div>'
 }
 function objective(){
  const hearing=part<3,card=hearing?soundTests[unit][part]:readingTests[unit][part-3]
  const n=part===1?1:2
  const script=()=>paper(card.sound.map(([line],i)=>'<div>'+(card.sound.length>1?i%2?'B　':'A　':'')+esc(line)+'</div>').join(''),'trans')
  const show=hearing&&db.mute
  if(show)s.help=true
  const opt=card.opts.map((x,i)=>b('pick:'+i,'<b>'+'abc'[i]+'</b>'+(card.pics?.[i]?'<span class="benchPic">'+picture(card.pics[i])+'</span>':'')+'<span lang="de">'+lb(x)+'</span>','light')).join('')
  const prompt=paper(lb(card.q),'question')
  const title=partName(part)+' · '+labels[part]
  const state=s
  const sequence=async(el,rate,id)=>{
   if(state.busy)return
   state.busy=true
   if(rate<1||state.played>=n)state.help=true
   const status=$('#miniAudio')
   let ok=true
   for(const [i,[text,v]] of card.sound.entries()){
    status.textContent='第 '+(state.played+1)+' 遍'+(card.sound.length===1?'':'　·　'+(i+1)+' / '+card.sound.length)
    ok=await speak(text,v,rate,el)
    if(id!==active)return
    if(!ok)break
   }
   if(id!==active)return
   state.busy=false
   if(ok){
    state.played++
    status.textContent='已听 '+state.played+' 遍　·　'+(state.help?'辅助练习':state.played>=n?'再听将记为辅助':'还可以按考场次数听 '+(n-state.played)+' 遍')
    const c=$('#lab [data-mini=sound]');if(c)c.innerHTML=icon('play')+'再听'
   }else status.textContent='暂时播不出来。重听或看原文都可以。'
  }
  stage(title,intro(part)+(hearing?sub(show?'静音中，这次按看原文练习。':notice):'')+
   (card.text?paper(lb(card.text),'trans'):'')+prompt+
   (hearing&&!show?row(b('sound',icon('play')+bars+'播放','sound')+b('slow','慢放','tiny')+b('script','原文','tiny'))+'<div id="miniAudio" role="status"></div>':'')+
   '<div id="miniWhere">'+(show?script():'')+'</div>'+
   '<div class="miniOptions '+(card.pics?.length?'withPics':'')+'">'+opt+'</div><div id="miniHint"></div>'+
   row(b('focus','给我一个技巧','tiny')+b('overview','选题型','tiny')),
   (k,el,id)=>{
    if(k==='sound'||k==='slow')return sequence(el,k==='slow'?.78:1,id)
    if(k==='script'){s.help=s.show=true;$('#miniWhere').innerHTML=script();return}
    if(k==='focus'){s.help=true;$('#miniHint').textContent=card.focus;return}
    if(!k.startsWith('pick:'))return
    if(hearing&&!show&&!s.played&&!s.show)return $('#miniHint').textContent='先听完一遍，或者打开原文。'
    const chosen=+k.slice(5),ok=chosen===card.key
    log(ok?'命中':'待练',+ok,1,s.help)
    const optText=i=>(i===card.key?'✓ ':'')+lb(card.opts[i])
    const summary=tag((ok?'判断正确':'看看差在哪里')+(s.help?'　·　有帮助':''))+prompt+
     (!ok?'<p>你选了　'+optText(chosen)+'</p>':'')+
     '<p><b>答案　'+optText(card.key)+'</b></p>'+explain(card)+
     (hearing?script():card.text?paper(lb(card.text)):'')+
     fold('换位看看这道题怎么出的',sub(card.focus)+'<p>如果由你来出题，哪一个听起来很合理的词会让人选错？把它和对应的人、日期或动作一起说出来。</p>')+
     endBar()
    stage('结果 · '+labels[part],summary)
    chime(ok)
   })
 }
 function fill(){
  const z=forms[unit],draft=note()
  draft.fields??=[]
  const guide=paper(lb(z.text))
  stage('Schreiben · 表格',intro(part)+guide+'<h3 lang="de">'+esc(z.name)+'</h3>'+sub('0　'+esc(z.example))+
   z.fields.map(([text],i)=>'<label class="formEntry"><span>'+(i+1)+'　'+esc(text)+'</span><input class="field" lang="de" autocomplete="off" maxlength="80" data-f="'+i+'" value="'+esc(draft.fields[i]||'')+'"></label>').join('')+
   '<div id="miniHint">'+(draft.help?esc(z.focus):'')+'</div>'+row(b('check','核对这 5 格','primary')+b('focus','看技巧','tiny')+b('overview','留好草稿','tiny')),
   k=>{
    if(k==='focus'){draft.help=true;save();$('#miniHint').textContent=z.focus;return}
    if(k!=='check')return
    let hits=0
    const results=z.fields.map(([text,ex],i)=>{
     const work=draft.fields[i]||'',right=valid(ex,work)
     hits+=+right
     return '<div class="fPair"><b>'+esc(text)+'</b><span>'+(right?'✓　'+esc(work):esc(work||'未填')+' → <b>'+esc(ex.split('|')[0])+'</b>')+'</span></div>'
    }).join('')
    log(hits===5?'完成':'待练',hits,5,draft.help)
    stage('表格 · '+hits+' / 5',tag(z.name)+results+sub(z.focus)+guide+
     sub('只核对常见写法。其他等价表达可以对照原文判断。')+endBar())
   })
  for(const el of document.querySelectorAll('#lab [data-f]'))el.oninput=()=>{draft.fields[+el.dataset.f]=el.value;save()}
 }

 function screen(){
  const z=messages[unit],draft=note()
  if(draft.edited||draft.mail)return write()
  stage('先当阅卷人',tag('Schreiben · Teil 2')+'<h3>你是收件人，还缺哪条信息？</h3>'+
   sub(z.example)+paper(lb(z.draft),'trans')+
   '<div class="miniOptions">'+z.checklist.map((t,i)=>b('miss:'+i,esc(t))).join('')+'</div>'+
   row(b('write','直接动笔','tiny')+b('overview','选题型','tiny')),k=>{
    if(k==='write')return write()
    if(!k.startsWith('miss:'))return
    const ix=+k.slice(5)
    draft.edited=true;draft.gap=ix;save()
    stage('阅卷笔记',tag(ix===z.gap?'你找到了缺口':'再看看收件人需要什么')+
     '<h3>还需要给出　'+esc(z.checklist[z.gap])+'</h3>'+sub(z.why)+paper(lb(z.draft))+
     row(b('write','换一封，自己写','primary')+b('overview','选题型','tiny')),
     a=>{if(a==='write')write()})
   })
 }
 function write(){
  const z=messages[unit],draft=note()
  const prompt=paper(esc(z.topic)+'<ul>'+z.points.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>')
  const counter=()=>{const n=countWords(draft.mail||'');return n+' 词　·　约 30 词即可，先照顾全部三点。'}
  stage('Schreiben · 短邮件',tag('换你来写 · 任务已改变')+prompt+
   '<label class="draftLabel">Ihre Nachricht<textarea id="miniMail" autocomplete="off" lang="de" spellcheck="false" maxlength="2000" rows="7" placeholder="称呼、三点、问候和署名">'+esc(draft.mail||'')+'</textarea></label>'+
   lettersBar('miniMail')+'<div class="hint" id="miniCount">'+counter()+'</div><div id="miniHint">'+(draft.help?z.rubric.map(esc).join('　·　'):'')+'</div>'+
   row(b('mark','交给自己评分','primary')+b('outline','看中文任务','tiny')+b('overview','留好草稿','tiny'))+
   sub('可以使用虚构的姓名和地址。草稿保存在当前浏览器。'),
   k=>{
    if(k==='outline'){draft.help=true;save();$('#miniHint').textContent=z.rubric.join('　·　');return}
    if(k==='mark'){
     if(!draft.mail?.trim())return $('#miniHint').textContent='先写一两句再核对。不会时可以看中文任务。'
     return rubric()
    }
   })
  $('#miniMail').oninput=e=>{draft.mail=e.target.value;save();$('#miniCount').textContent=counter()}
 }
 function rubric(){
  const z=messages[unit],draft=note()
  const points=[...z.rubric,'称呼、问候和署名符合收件人身份']
  const max=[3,3,3,1]
  const g=[]
  const guide=points.map((x,i)=>'<section class="miniMark"><b>'+(i+1)+'　'+esc(x)+'</b>'+row(pLabel.map((name,j)=>b('rate:'+i+':'+j,name+' '+j*max[i]/2,'light')).join(''))+'</section>').join('')
  stage('按四项给自己打分',tag('写作第二部分 · 10 分')+paper(lb(draft.mail),'trans')+
   sub('每一点，能让对方读懂要点就给足分。缺一半或意思含糊给一半，没写或无法理解给零分。格式单列 1 分。')+
   fold('展开一种参考写法',paper(lb(z.solution))+demo('example','听参考邮件'))+
   guide+'<div id="miniHint" role="status"></div>'+row(b('save','记录自评','primary')+b('revise','改一下','tiny')+b('overview','留好草稿','tiny')),
   (k,el)=>{
    if(k==='example')return speak(z.solution.replaceAll('\n',' '),0,.94,el)
    if(k==='revise'){draft.help=true;save();return write()}
    if(k.startsWith('rate:')){
     const [,i,j]=k.split(':')
     g[+i]=max[+i]*+j/2
     for(const it of el.parentNode.children){it.classList.toggle('selected',it===el);it.setAttribute('aria-pressed',String(it===el))}
     return
    }
    if(k==='save'){
     const missing=max.findIndex((_,i)=>!Number.isFinite(g[i]))
     if(missing!==-1){$('#miniHint').textContent='第 '+(missing+1)+' 项还没有评价。';document.querySelectorAll('#lab .miniMark')[missing].scrollIntoView({block:'center'});return}
     draft.ratings=g;log('自评',sum(g),10,draft.help)
     const ix=g.findIndex((x,i)=>x<max[i])
     stage('写作自评 · '+sum(g)+' / 10',tag('只作练习记录')+
      sub(ix<0?'再读一次，看看收件人能否直接照着行动。':'下次先检查这一点　'+esc(points[ix]))+
      paper(lb(draft.mail))+'<h3>一种写法</h3>'+paper(lb(z.solution))+
      row(demo('sample','听参考邮件')+b('revise','回去修改','tiny'))+endBar(),
      (id,key)=>{if(id==='sample')return speak(z.solution.replaceAll('\n',' '),0,.94,key)
       if(id==='revise'){draft.help=true;save();return write()}})
    }
   })
 }
 function answer(){
  const list=oral(unit)[part-8],x=list[s.sub],state=s
  const isFirst=part===8&&s.sub===0
  const task=part===8?'试着一口气说，不用真实个人资料。':s.sub?'你现在是回答的人。听清问题，用一个完整意思回应。':'先独立说出来，再回听或对照示范。'
  const prompt=x.pic?'<div class="requestCard" role="img" aria-label="'+esc(x.alt)+'">'+picture(x.pic)+'</div>':
    '<div class="requestCard '+(isFirst?'persona':'')+'">'+(x.theme?'<small>Thema · '+esc(x.theme)+'</small>':'')+'<span lang="de">'+esc(x.cue)+'</span></div>'
  self='';heardSelf=false
  if(db.mute)s.help=true
  const content=tag(partName(part)+'　·　'+(s.sub+1)+' / '+list.length)+'<h3>'+esc(x.goal)+'</h3>'+prompt+
   (db.mute?'':row(b('line',icon('play')+'听对方','sound')+b('script','原文','tiny')+b('hint','给个技巧','tiny')))+
   '<div id="miniLine">'+(db.mute?paper(esc(x.line)):'')+'</div><div id="miniListen" role="status"></div>'+sub(task)+
   '<div id="spokenWork">'+(db.mute?'<label>练习用草稿<textarea id="mockSpeech" lang="de" maxlength="500" rows="3" placeholder="先用德语写一个回应"></textarea></label>':
    row(b('mic',icon('mic')+'录音自查')+b('mine','回听自己','light',true)))+
    row(b('ok',db.mute?'写完对照':'我说完了，对照一下','primary')+b('model','先学示范','tiny'))+'</div>'+
   '<div id="miniSays" role="status"></div>'+(s.sub===0&&!store.listener?.[unit*3+part-8]?row(b('earrole:'+(unit*3+part-8),'先当一次考官 · 比较两种说法','tiny')):'')+footer()
  let url='',captured=false
  const id=stage('Sprechen · '+labels[part],content,
   (k,el,token)=>{
    const msg=t=>{if(token===active)$('#miniSays').textContent=t}
    const text=$('#miniLine')
    if(k==='line'){
     speak(x.line,x.v,1,el).then(ok=>{if(token===active&&!ok&&!document.querySelector('.playing')&&!state.recording)$('#miniListen').textContent='需要时可以点原文。'})
     return
    }
    if(k==='script'){state.help=true;text.innerHTML=paper(esc(x.line));return}
    if(k==='hint'){state.help=true;$('#miniListen').textContent=x.hint;return}
    if(k==='mic'){
     state.recording=true
     const rb=$('#lab [data-mini=mine]');rb.disabled=true
     recorder(el,ready=>{
      if(token!==active)return
      state.recording=false;url=ready;captured=false;rb.disabled=false;el.innerHTML=icon('mic')+'重新录音';msg('可以先回听，再核对示范。')
     },e=>{state.recording=false;msg(e)})
     return
    }
    if(k==='mine'&&url){
     const prev=url
     speak(url,0,1,el).then(ok=>{if(token===active&&prev===url){captured=ok;msg(ok?'已完整回听。':'暂时没听清，请再点回听。')}})
     return
    }
    if(k==='ok'||k==='model'){
     if(state.recording)return msg('请先点「停止录音」。')
     if(k==='ok'&&db.mute&&!$('#mockSpeech').value.trim())return msg('写一句再核对，也可以先学示范。')
     const written=$('#mockSpeech')?.value
     const useModel=k==='model'
     if(useModel)state.help=true
     const points=part!==8&&s.sub===0?2:1
     const rating=useModel?b('value:0','示范已看，下一步','primary'):
      pLabel.map((name,j)=>b('value:'+j,name+' '+j*points/2,'light')).join('')
     $('#spokenWork').innerHTML=(written?paper(lb(written)):'')+paper('<b>'+esc(x.sample)+'</b>'+
      row(demo('sample','听示范')+(url?demo('mine','回听自己'):'')))+
      sub(x.hint)+(useModel?'':sub('根据刚才的回答自评，能听懂且完成任务给满分。'))+row(rating)
     $('#miniLine').innerHTML=paper(esc(x.line))
     $('#miniSays').textContent=useModel?'这一轮记为看过示范。':''
     state.sampleOnly=useModel
     const target=$('#spokenWork')
     target.scrollIntoView({block:'nearest'})
     return
    }
    if(k==='sample')return speak(x.sample,0,.94,el)
    if(k.startsWith('value:')){
     const max=part!==8&&s.sub===0?2:1
     s.rated.push(max*Number(k.slice(6))/2)
     if(captured)s.heard=(s.heard||0)+1
     if(s.sampleOnly)s.misses++
     s.sampleOnly=false
     if(++s.sub<list.length)return answer()
     log(db.mute?'笔答自评':s.misses===list.length?'跟学':'自评',sum(s.rated),3,s.help)
     stage('本小节 · '+sum(s.rated)+' / 3',tag('练习自评')+
      sub((db.mute?'本次是静音笔答。':'完成 '+(list.length-s.misses)+' 次开口自评，完整回听 '+(s.heard||0)+' 次。')+
       '看示范后跳过的轮次按 0 记。这里不判断发音，分数只用于检查任务有没有说到。')+
      list.map((x,i)=>paper(esc(x.line)+'<br><b>'+esc(x.sample)+'</b>'+demo('example:'+i,'听')+sub(x.hint))).join('')+endBar(),
      (action,ctrl)=>{if(action.startsWith('example:'))return speak(list[+action.split(':')[1]].sample,0,.94,ctrl)})
    }
   })
  if(!db.mute&&id===active)$('#lab [data-mini=line]').click()
 }
 if(Number.isInteger(mode?.part)&&mode.part>=0&&mode.part<labels.length)start(mode.part)
 else if(mode==='file')landing()
 else list()
}
