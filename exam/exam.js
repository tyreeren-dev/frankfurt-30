import {maxes,validField,rated,fromExam} from './after.js'
import { papers, demo, directions, numberLine, testVoice } from './papers.js'
export { examLines } from './papers.js'

const esc = (s='') => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const block = s=>esc(s).replaceAll('\n','<br>')
const pad = n=>String(n).padStart(2,'0')
const clock = ms=>{const s=Math.max(0,Math.ceil(ms/1000)); return pad(Math.floor(s/60))+':'+pad(s%60)}
const sum = a=>a.reduce((s,n)=>s+n,0)
const count = a=>a.filter(n=>Number.isInteger(n)).length
const part = i=>i<6?1:i<10?2:3
const reps = i=>part(i)===2?1:2
const total = a=>Math.round(sum(a)*166/100)
const words = s=>(s.match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu)||[]).length
const title = ['听力','阅读','写作','口语']
const getPaper = id=>papers.find(p=>p.id===id)
const choice = (opts,i)=>opts[i]??'未作答'
const mode = r=>r.strict?'限时首考':r.reason||'自主练习'
const wait = ms=>new Promise(resolve=>setTimeout(resolve,ms))
const grades = ['未完成','部分','清楚完整']
const pictos={
  cup:'<path fill="#f5c06b" d="M11 11h33v13q-3 10-16 10T11 24ZM44 15h4q13 1 4 10l-9 1M5 35h53M21 7q-4-3 0-5M30 7q-4-3 0-5M37 7q-4-3 0-5"/>',
  door:'<path d="M12 37V4h39v33M9 37h46"/><path fill="#d8b47e" d="M16 6l22 6v26l-22-3Z"/><circle cx="33" cy="24" r="1.6"/>',
  umbrella:'<path fill="#75c6b2" d="M6 22a26 19 0 0 1 52 0q-6-5-13 0-6-5-13 0-7-5-13 0-6-5-13 0Z"/><path d="M19 21Q18 10 32 4q14 8 13 17M32 20v13c0 7-10 6-10 0M32 3V1"/>',
  pen:'<path fill="#efba50" d="M7 35l5-11L46 3l7 10-35 21Z"/><path d="M12 24l6 10m20-26 7 9M27 9l8-5 3 4M9 32l2 3"/>',
  key:'<circle cx="18" cy="21" r="13"/><circle cx="14" cy="17" r="3"/><path d="M31 21H61M55 21v10M46 21v7"/>',
  window:'<path d="M4 35h56M9 35V5h46v30M32 5v30M9 17h46M18 10l-4 4M45 22l-7 7M51 23l-5 5"/>',
  table:'<path d="M7 25h50v-6L47 7H17L7 19h50M11 25v10m41-10v10M20 25v5m23-5v5"/>',
  bread:'<path fill="#f3c078" d="M4 27Q2 12 22 8Q57 3 60 26Q60 34 32 34T4 27ZM15 11q6 0 7 11M29 8q5 1 7 10M43 9q5 1 6 8"/>',
  light:'<path d="M26 30c0-7-6-7-6-15a12 12 0 0 1 24 0c0 8-6 8-6 15ZM27 34h10M29 38h6M9 14h5M50 14h5M46 5l4-3M18 5l-4-3M14 24l-4 3M50 24l4 3"/>',
  bag:'<path fill="#ebbb85" d="M11 12h42l4 24H7Z"/><path d="M24 18V11a8 8 0 0 1 16 0v7"/>',
  phone:'<rect x="22" y="2" width="20" height="36" rx="4"/><path d="M30 6h4M31 34h2M23 30h18"/>'
}
export function picture(key){
  let body=pictos[key]
  if(/^time[0-9]{4}$/.test(key)){
    const h=Number(key.slice(4,6)),m=Number(key.slice(6,8))
    body='<circle fill="white" cx="32" cy="20" r="18"/>'+
     Array.from({length:12},(_,i)=>'<path stroke-width="1.3" d="M32 4v3" transform="rotate('+30*i+' 32 20)"/>').join('')+
     '<path stroke="#173947" stroke-width="3" d="M32 20V11" transform="rotate('+((h%12)*30+m*.5)+' 32 20)"/>'+
     '<path stroke="#ae392c" stroke-width="1.6" d="M32 20V7" transform="rotate('+(m*6)+' 32 20)"/><circle cx="32" cy="20" r="1"/>'
  }
  if(/^night[123]$/.test(key))body=Array.from({length:+key.at(-1)},(_,i)=>'<path fill="#ffd573" transform="translate('+(31-(+key.at(-1)-1)*10+i*20)+' 20)" d="M4 -9A10 10 0 1 0 8 7Q-5 6 4 -9Z"/>').join('')
  if(key?.startsWith('sweater')){
   const tint={sweaterRed:'#c34c42',sweaterBlue:'#4473a5',sweaterBlack:'#282d34'}[key]
   body='<path fill="'+tint+'" d="M12 7L24 3Q32 14 40 3l12 4 9 19-10 5-7-14v19H20V17l-7 14-10-5Z"/><path stroke="#fdf2db" stroke-width="1.3" d="M23 32h18M26 9q6 5 12 0"/>'
  }
  const color={red:'#c34c42',blue:'#4473a5',black:'#313235'}[key]
  if(color)body=pictos.bag.replace('#ebbb85',color)
  return body?'<svg viewBox="0 0 64 40" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+body+'</svg>':esc(key)
}

export function estimate(p,r){
  const marks=['h','r'].map(k=>p[k].filter((x,i)=>r[k][i]===x.key).length)
  const form=p.form[3].filter((_,i)=>validField(p,r,i)).length
  const values=rated(p,r)
  marks.push(form+Math.round(sum(values.slice(0,4))),Math.round(sum(values.slice(4))))
  const eligible=Boolean(r.strict && r.fresh && !r.reason && r.heard===15 &&
    ['h','r'].every(k=>p[k].every((x,i)=>Number.isInteger(r[k][i])&&r[k][i]>=0&&r[k][i]<x.opts.length)) &&
    p.form[3].every((_,i)=>r.w[i]?.trim()) && r.mail.trim() && p.s.every((_,i)=>r.s[i]===true) &&
    maxes(p).every((mx,i)=>[0,mx/2,mx].includes(r.g[i])) && r.honest===true)
  return {marks,score:total(marks),eligible}
}
export function streak(history){
  let now=0,best=0
  const used=new Set()
  for(const entry of history){
    if(!entry?.fresh || !getPaper(entry.id) || used.has(entry.id))continue
    used.add(entry.id)
    now=entry.eligible && entry.score>=75 ? now+1 : 0
    best=Math.max(now,best)
  }
  return {now,best}
}
function validRun(r){
  if(!r || !getPaper(r.id) || !['h','rw','ready','s','grade'].includes(r.stage))return false
  if(!Number.isInteger(r.tab)||r.tab<0||r.tab>4||!Number.isInteger(r.heard)||r.heard<0||r.heard>15)return false
  if(!['h','r','w','s','g','notes'].every(k=>Array.isArray(r[k])))return false
  return typeof r.mail==='string' && typeof r.reason==='string' &&
    r.w.concat(r.notes).every(x=>x==null||typeof x==='string') && Number.isInteger(r.i) &&
    r.i>=0 && r.i<(r.stage==='s'?11:15) && Number.isFinite(r.end) && Number.isFinite(r.left)
}
const button=(key,label,cls='',disabled=false)=>'<button type="button" class="'+cls+'" data-ex="'+esc(key)+'"'+(disabled?' disabled':'')+'>'+label+'</button>'
const paper=(s,cls='')=>'<section class="exPaper '+cls+'">'+s+'</section>'
const row=(s)=>'<div class="exRow">'+s+'</div>'
const tip=(s)=>'<p class="exTip">'+s+'</p>'
const tag=(s)=>'<span class="exTag">'+esc(s)+'</span>'
const heading=(sub,main)=>'<div class="exSub">'+esc(sub)+'</div><h2>'+esc(main)+'</h2>'
const quote=s=>'<div class="exQuote" lang="de">'+block(s)+'</div>'
const transcript=x=>'<div lang="de" class="exText">'+x.sound.map(([s,v])=>'<p><b>'+(v%2?'B':'A')+'</b> '+esc(s)+'</p>').join('')+'</div>'
const detail=(label,content)=>'<details><summary>'+label+'</summary>'+content+'</details>'
const blank=()=>({version:1,seen:[],history:[],last:{},run:null})
const buttons=['A','B','C']
const labels=['听力','读写','口试','自评']

export function mountExam(root,api){
  const wrap=document.createElement('div')
  wrap.className='exam'
  root.replaceChildren(wrap)
  const $=s=>wrap.querySelector(s)
  const panel=root.closest("dialog")
  const offset=()=>panel?.querySelector(".top")?.getBoundingClientRect().height||0
  const size=()=>wrap.style.setProperty("--ex-top",offset()+"px")
  const header=panel?.querySelector(".top")
  const observerSize=header&&typeof ResizeObserver==='function'?new ResizeObserver(size):null
  observerSize?.observe(header)
  size()
  let d=api.get()??blank()
  if(d.version!==1||!Array.isArray(d.history)||!Array.isArray(d.seen)||!d.last)d=blank()
  const save=()=>api.save(d)
  d.history=d.history.filter(item=>item&&getPaper(item.id))
  if(typeof d.last!=='object')d.last={}
  if(!d.first||typeof d.first!=='object')d.first={}
  for(const entry of d.history)if(!d.seen.includes(entry.id))d.seen.push(entry.id)
  let run=validRun(d.run)?d.run:null
  let p=run&&getPaper(run.id), result=null
  let drill=null, cycle='', generation=0, busy=false, sample=false, chosen=null, pending='', note='', fileAudio=null
  let stepAt=0, showSub=false, intro=false, mic=null, micPending=false, disposed=false
  const recordings=new Map()
  const active=()=>run&&!run.paused&&['h','rw','s'].includes(run.stage)
  const remaining=()=>run.paused?run.left:Math.max(0,run.end-Date.now())
  const markHelp=label=>{
    if(run.strict)run.reason=label
    run.strict=false
  }
  const stopMic=()=>{
    if(!mic)return
    if(mic.state!=='inactive')mic.stop()
    mic.stream.getTracks().forEach(t=>t.stop())
    mic=null
  }
  const revoke=()=>{
    for(const src of recordings.values())URL.revokeObjectURL(src)
    recordings.clear()
  }
  const cancel=()=>{
    generation++
    if(busy)api.stop()
    busy=false
    fileAudio?.pause()
    fileAudio=null
    stopMic()
    micPending=false
    intro=false
    cycle=''
    stepAt=0
  }
  function pause(reason='暂停练习'){
    if(!active())return
    run.left=remaining()
    run.paused=true
    markHelp(reason)
    cancel()
    save()
  }
  function cleanup(){
    if(disposed)return
    disposed=true
    clearInterval(timer)
    observer.disconnect()
    observerSize?.disconnect()
    window.removeEventListener('pagehide',leave)
    document.removeEventListener('visibilitychange',hide)
    pause('中断后续做')
    cancel()
    revoke()
    wrap.remove()
  }
  function leave(){
    pause('中断后续做')
    if(!disposed)render()
  }
  function hide(){
    if(document.hidden&&mic){stopMic();render(false)}
  }
  const observer=new MutationObserver(()=>{if(!wrap.isConnected)cleanup()})
  observer.observe(document.documentElement,{childList:true,subtree:true})
  window.addEventListener('pagehide',leave)
  document.addEventListener('visibilitychange',hide)
  // A reloaded or transferred timed attempt cannot certify uninterrupted listening.
  if(active()){
    run.left=Math.min(run.left,remaining())
    run.paused=true
    markHelp('中断后续做')
    save()
  }
  function home(){
    const {now,best}=streak(d.history)
    const forms=papers.map(x=>{
      const seen=d.seen.includes(x.id)
      const prev=d.last[x.id]
      const first=d.first[x.id]
      return paper('<div class="exNum">'+x.id+'</div>'+tag(seen?'已开启':'新卷')+
        '<h3>模拟卷 '+x.id+'</h3>'+tip(prev?'上次估分 '+esc(prev.score)+' / 100':seen?'可重练，首考已使用':'听读写说 · 约 80 分钟')+
        row(button('pick:'+x.id,seen?'再练一次':'查看考前说明','exPrimary')+(prev?button('review:'+x.id,'复盘'):'')+(first&&prev&&!prev.fresh?button('first:'+x.id,'首份答案'):'')))
    }).join('')
    const log=d.history.slice().reverse().map(x=>'<div class="exLog"><b>'+esc(x.id)+' 卷</b> <span>'+esc(x.date)+' · '+esc(x.mode)+'</span><b>'+esc(x.score??'—')+'</b> '+tag(x.eligible?(x.score>=75?'达标':'未达标'):'不计入')+'</div>').join('')
    return heading('START DEUTSCH 1   /   ERWACHSENE','成人 A1 模考室')+
      '<div class="exBanner"><div><small>个人目标 · 连续两套陌生卷达到 75 分</small><h3>'+(best>=2?'已达成自评目标':'还需连续达标 '+Math.max(0,2-now)+' 套')+'</h3>首考连续达标 '+now+' 套 · 最长 '+best+' 套</div><strong>'+now+'<small> / 2</small></strong></div>'+
      tip('共 '+papers.length+' 套独立原创卷。限时首考只计有效新卷，估分含写作和口语自评。重练不增加或打断连续记录。新卷若中断、改练习、放弃或未达标，连续记录归零。')+
      '<div class="exGrid">'+forms+'</div>'+
      (papers.filter(x=>!d.seen.includes(x.id)).length+now<2 && best<2?tip('当前未开启的试卷不足以达成连续目标。可复练错题，用未做过的官方样卷独立核验。'):'')+
      row(button('warm','先练两道听力 · 不消耗新卷')+button('test',busy?'正在试音…':'试听两种声音','',busy||api.muted()))+
      (api.muted()?tip('静音已开。可用字幕练习。限时首考需要先在游戏中开声音。'):'')+
      (d.history.length?'<h3>本机记录</h3>'+log:'')+
      detail('如何计分与保存',tip('每科原始分 15。写作短文与口试各取整，四科原始分合计乘 1.66，再四舍五入。正式考试要求完成全部科目并达到 60 分，写作与口试由两位考官独立评分。这里用你逐项自评的结果估算，不代表正式成绩。')+
        tip('试卷开启状态、作答和成绩随游戏存档保存在本机。请使用虚构姓名，勿填真实地址和电话。录音仅用于当前面板回听，离开后释放。新设备请先导入最新存档。')+
        '<a href="https://www.goethe.de/de/spr/prf/ueb/pa1.html" target="_blank" rel="noopener noreferrer">歌德学院成人 A1 官方练习 ↗</a>')
  }
  function preflight(){
    const fresh=!d.seen.includes(chosen)
    return heading('MODELLTEST  /  '+chosen, '开始前，留出一段安静的时间')+
      paper('<div class="exTrip"><b>20′<small>听力</small></b><b>25′<small>阅读</small></b><b>20′<small>写作</small></b><b>15′<small>口试</small></b></div>'+
        '<p>笔试连续 65 分钟。听力先读题再听，三个部分分别播放 2、1、2 遍，按顺序自动切题。之后读写共用 45 分钟，可来回检查。口试另行启动，三部分各限 5 分钟，单人模拟考官与同伴。</p>'+
        '<p>首考请开声音、关翻译和拼写辅助，不查词。合成语音和单人轮答与现场有差异。请用虚构身份参加，实际开口作答。成绩含自评。</p>'+
        (fresh?'<p class="exWarn"><b>开启后即标记为已见。</b> 自主练习也会用掉这份新卷。暂停、关闭或刷新会转为续练。</p>':tip('这份卷已开启过，只能复练。'))+
        (fresh?row(button('test',busy?'正在播放…':sample?'重新试音':'先试听 · 两种德语声音','',busy||api.muted())+button('start:strict','听清了，开始限时首考','exPrimary',!sample||busy||api.muted())):'')+
        (api.muted()?tip('静音时听力会显示原文。请先返回游戏打开声音，再参加首考。'):'')+
        row(button('back','返回')+button('start:free',fresh?'开启此卷做自主练习':'自主练习 · 可暂停和重听','',busy)))+
      tip('试音不读取试题。自主练习可手动切题、查看原文和跳过分区，得分仅供参考。')
  }
  function warm(){
    return heading('TONPROBE  /  00','听力热身')+tip('先读题，播放后自己作答。展开看答案和原文。这两题不计分。')+
      demo.map((x,i)=>paper('<h3>'+esc(x.q)+'</h3>'+x.opts.map((s,j)=>'<p>'+buttons[j]+' · '+esc(s)+'</p>').join('')+
        button('warmPlay:'+i,'播放示例','',busy||api.muted())+
        detail('核对答案与原文',transcript(x)+tip(buttons[x.key]+' · '+esc(x.why))))).join('')+button('back','返回模考室')
  }
  function head(){
    return '<div class="exBar"><div><b>'+esc(p.id)+' 卷 · '+labels[{h:0,rw:1,ready:2,s:2,grade:3}[run.stage]]+'</b> '+tag(mode(run))+'</div>'+
      (active()?'<time>'+clock(remaining())+'</time>'+button('pause','暂停','exMini'):'')+'</div>'
  }
  function dialog(){
    const map={
      pause:['要暂停吗？',run.strict?'暂停后可继续作答，这份卷会转为练习且不能重新首考。':'保存进度并暂停计时。','暂停并保存'],
      abandon:['放弃这次作答？','该卷仍然记为已见，本次作答将清除。','放弃作答'],
      help:['切换为自主练习？','可以重听与看原文，这份卷不再计入陌生卷目标。','切换'],
      submit:['交笔试卷？','阅读已答 '+count(run.r)+' / 15，表格已填 '+run.w.filter(x=>x?.trim()).length+' / 5，短文 '+words(run.mail)+' 词。提交后不能修改。','交笔试卷'],
      skip:['提交听力？','已答 '+count(run.h)+' / 15。确认后进入读写。','进入读写'],
      talk:['交口试卷？','未完成的轮次不得分。提交后进入自评。','提交']
    }
    const [label,msg,action]=map[pending]
    return '<div class="exConfirm" role="dialog" aria-modal="true">'+paper('<h3>'+label+'</h3>'+tip(msg)+row(button('cancel','返回')+button('confirm',action,'exPrimary')))+'</div>'
  }
  function questions(key,x,i){
    const sel=run[key][i]
    return '<div class="exQuestion" lang="de"><b>'+pad(i+1)+' · '+esc(x.q)+'</b><div class="exOptions '+(x.pics?.length?'exPics':'')+'">'+x.opts.map((s,j)=>'<button type="button" data-ex="pickOpt:'+key+':'+i+':'+j+'" aria-pressed="'+(sel===j)+'"><span class="exLetter">'+buttons[j]+'</span><span>'+(x.pics?.[j]?'<span class="exPic" aria-hidden="true">'+picture(x.pics[j])+'</span>':'')+block(s)+'</span></button>').join('')+'</div></div>'
  }
  function numberRow(k,n,at,disabled=false){
    return '<div class="exNav">'+Array.from({length:n},(_,i)=>button(k+':'+i,i+1,(i===at?'exOn ': '')+(run[k][i]!=null?'exDone':''),disabled)).join('')+'</div>'
  }
  function hearing(){
    const i=run.i, x=p.h[i], pt=part(i)
    const finished=run.heard>=15
    const ex=demo[pt-1]
    return heading('HÖREN  /  TEIL '+pt+'  ·  '+(pt===2?'EINMAL':'ZWEIMAL'),finished?'检查听力答卷':'第 '+(i+1)+' 题，共 15 题')+
      (intro&&ex?paper('<b>Beispiel · '+esc(ex.q)+'</b><p>'+ex.opts.map((s,j)=>(j===ex.key?'✓ ':'')+esc(s)).join(' 　 ')+'</p>'):'')+
      '<div class="exPlayer"><span class="exWave '+(busy?'exPlaying':'')+'">ı❙ı❙ı</span><strong data-status></strong></div>'+
      paper(questions('h',x,i)+(showSub||api.muted()?transcript(x):'')+
        (!run.strict?row(button('play',busy?'播放中…':'再听一遍','',busy||api.muted())+button('sub',showSub?'隐藏原文':'看原文')+
          (i<14?button('h:'+(i+1),'下一题 →','exPrimary'):'')):''))+
      numberRow('h',15,i,run.strict&&!finished)+
      row(tip('已答 '+count(run.h)+' / 15')+(finished||!run.strict?button('skip','提交听力','exPrimary'):button('help','改用练习模式')))
  }
  function input(k,i,val,max=70){
    const attr=' lang="de" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="'+max+'" data-field="'+k+':'+i+'"'
    return k==='w'?'<input '+attr+' value="'+esc(val)+'">':'<textarea '+attr+' rows="'+(k==='mail'?7:2)+'">'+esc(val)+'</textarea>'
  }
  function letters(){
    return '<div class="exKeys">'+[...'äöüßÄÖÜ'].map(c=>button('letter:'+c,c,'exMini')).join('')+'</div>'
  }
  function readWrite(){
    const tab=run.tab
    const tabs=['Lesen 1','Lesen 2','Lesen 3','Formular','E-Mail']
    let body=''
    if(tab<3){
      const offset=tab*5
      const samples=['„Ich komme um acht.“ → Die Person kommt vor neun. ✓ Richtig','Sie suchen Brot. A · Bäckerei / B · Metzgerei → A','„Kein Eintritt!“ → Man darf hineingehen. ✗ Falsch']
      body=heading('LESEN  /  TEIL '+(1+tab),['Nachrichten','Anzeigen','Hinweise'][tab])+
        '<p lang="de">'+(tab===1?'Welches Angebot passt zur Situation? Wählen Sie a oder b.':'Lesen Sie die Texte. Stimmen die Aussagen?')+'</p>'+
        detail('Beispiel',quote(samples[tab]))+
        p.r.slice(offset,offset+5).map((x,j)=>paper((x.text?quote(x.text):'')+questions('r',x,j+offset))).join('')
    }else if(tab===3){
      const [name,context,example,fields]=p.form
      body=heading('SCHREIBEN  /  TEIL 1',name)+paper('<p lang="de">Ergänzen Sie die fünf Angaben im Formular.</p>'+quote(context)+tip(esc(example))+
        fields.map(([field],i)=>'<label class="exField" lang="de">'+(i+1)+'. '+esc(field)+input('w',i,run.w[i])+'</label>').join('')+letters())
    }else{
      const [context,points]=p.mail
      body=heading('SCHREIBEN  /  TEIL 2','Eine Nachricht')+paper(quote(context)+
        '<ul lang="de">'+points.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><p lang="de">Schreiben Sie etwa 30 Wörter zu diesen drei Punkten. Denken Sie an Anrede und Gruß.</p>'+
        '<label>Ihr Text'+input('mail',0,run.mail,2500)+'</label>'+letters()+'<small data-count>'+words(run.mail)+' Wörter</small>')
    }
    return '<div class="exTabs">'+tabs.map((x,i)=>button('tab:'+i,x,tab===i?'exOn':'')).join('')+'</div>'+
      tip('读写共用 45 分钟，建议阅读 25 分钟、写作 20 分钟。各页可随时返回检查。')+body+
      row((tab?button('tab:'+(tab-1),'上一页'):'')+(tab<4?button('tab:'+(tab+1),tabs[tab+1]+' →','exPrimary'):'')+button('submit','交笔试卷',tab===4?'exPrimary':''))
  }
  function ready(){
    return heading('SPRECHEN  /  15 MINUTEN','笔试已交卷')+
      paper('<p>接下来模拟一场口试。先自我介绍，再按词卡互相问答，最后根据图卡提出请求并回应同伴。每个部分最多 5 分钟，可在答完后直接前进。</p>'+
        '<p>请用虚构信息直接开口。点“已说完”记录你完成的轮次。可选本机录音仅供交卷后自评回听，不会自动识别或判分，退出面板后即丢弃。</p>'+
        tip('口试开始后才出题，不另设准备时间。'+(api.muted()?'静音时可打字模拟，不计首考。':''))+
        row(button('oral','开始口试','exPrimary')+button('abandon','放弃作答')))
  }
  function speaking(){
    const i=run.i, x=p.s[i], muted=api.muted()
    const icon=x.icon?'<div class="exIcon" aria-label="'+esc(({key:'钥匙',window:'窗户',light:'灯',bread:'面包',bag:'包',phone:'手机',cup:'一杯热饮',door:'门',umbrella:'雨伞',pen:'笔'})[x.icon])+'" role="img">'+picture(x.icon)+'</div>':''
    return heading('SPRECHEN  /  TEIL '+x.part+'  ·  '+(i+1)+' / 11',x.name)+
      paper('<div class="exCard" lang="de">'+icon+esc(x.card)+'</div>'+
        (showSub||muted?transcript(x):'')+
        '<div class="exPlayer"><span class="exWave '+(busy||mic?'exPlaying':'')+'">ı❙ı❙ı</span><strong data-status></strong></div>'+
        row(button('play','请再说一遍','',busy||!!mic||muted)+(!run.strict?button('sub',showSub?'隐藏原文':'看原文'):button('help','改用练习模式')))+
        (muted?'<label>Ihre Antwort'+input('notes',i,run.notes[i],500)+'</label>':row(button('mic',mic?'■ 停止录音':micPending?'正在请求麦克风…':recordings.has(i)?'重新录制':'● 录音自查','',busy||micPending)))+
        row(button('spoken',muted?'确认作答 →':'已说完 →','exPrimary',busy||micPending)+button('miss','跳过此轮','',busy))+
        tip('本部分计时 5 分钟，超时会进入下一部分。'+(muted?'静音练习可直接输入。':'录音可选，已说完会停止录音。')))+
      (run.strict?'':button('talk','提前交口试卷'))
  }
  function rating(k,item,label,example,allow){
    const value=run.g[k]
    return '<div class="exRating"><b>'+esc(item)+'</b>'+tip(esc(label))+example+
      (allow?'<div class="exChoices">'+grades.map((g,j)=>{
        const score=maxes(p)[k]*j/2
        return button('rate:'+k+':'+j,g+' '+score,value===score?'exOn':'')
      }).join('')+'</div>':tag('未作答 · 0 分'))+'</div>'
  }
  function compareForm(r){
    return '<div class="exCheck">'+p.form[3].map(([label,answer],i)=>'<p><b>'+esc(label)+'</b><br>'+esc(r.w[i]||'—')+' '+(validField(p,r,i)?'✓':'→ '+esc(answer.split('|')[0]))+'</p>').join('')+'</div>'
  }
  function graded(){
    const [,pts,model,hints]=p.mail
    return heading('SELBSTEINSCHÄTZUNG','对照表现自评')+
      tip('正式考试由两名考官分别评分。这里没有自动发音分析。只根据实际表达评估，清楚达意即可得满分，部分完成或不够清楚得一半。')+
      paper('<h3>写作 · 短文</h3>'+quote(run.mail||'—')+detail('一封示例邮件',quote(model))+
        [...pts,'Anrede und Gruß'].map((q,i)=>rating(i,q,i===3?'称呼和落款自然完整得 1 分，缺一项或不合场合得 0.5 分，两项都没有得 0 分。':hints[i],'',run.mail.trim())).join(''))+
      paper('<h3>口语 · 对话与请求</h3>'+tip('提问要符合词卡主题。请求要让对方知道你希望他做什么。回答要切题，允许礼貌拒绝。示例只是一种可能。')+
        p.s.map((x,i)=>rating(i+4,(i+1)+' · '+x.name,x.card,
          (x.icon?'<span class="exPic">'+picture(x.icon)+'</span>':'')+quote(x.sound.at(-1)[0])+
          (run.notes[i]?quote(run.notes[i]):'')+row((recordings.has(i)?button('listen:'+i,'回听自己','',api.muted()):'')+button('example:'+i,'再听题目','',api.muted()))+
          detail('参考表达',quote(x.model)+button('hearModel:'+i,'听参考回答','',api.muted())),run.s[i])).join(''))+
      (run.strict?'<label class="exAudit"><input type="checkbox" data-honest '+(run.honest?'checked':'')+'>我此前没看过该卷，全程独立听音作答，口试确实开口，并按实际表现评分。</label>':'')+
      '<p class="exWarn" data-errors></p>'+row(button('finish','保存估分并查看解析','exPrimary')+button('abandon','放弃作答'))
  }
  function missed(){
    return ['h','r'].flatMap(k=>p[k].flatMap((x,i)=>result[k][i]===x.key?[]:[[k,i]]))
  }
  function breakdown(r){
    const clusters=[['对话','h',0,6],['广播','h',6,10],['留言','h',10,15],
      ['短讯','r',0,5],['广告','r',5,10],['告示','r',10,15]]
    return '<div class="exBreak">'+clusters.map(([label,k,lo,hi])=>{
      const n=p[k].slice(lo,hi).filter((x,j)=>r[k][lo+j]===x.key).length
      return '<div>'+label+' · '+n+' / '+(hi-lo)+'<progress max="'+(hi-lo)+'" value="'+n+'"></progress></div>'
    }).join('')+'</div>'
  }
  function reviewMissed(){
    const {items,at,correct,answer}=drill
    if(at===items.length)return heading('WIEDERHOLUNG','本轮答对 '+correct+' / '+at)+tip('复练不会更新原卷估分和达标记录。')+button('exitDrill','返回解析','exPrimary')
    const [k,i]=items[at], x=p[k][i], locked=answer!=null
    return heading(p.id+'  /  '+(k==='h'?'HÖREN':'LESEN')+'  ·  '+(at+1)+' / '+items.length,'错题重做')+
      tip('这一轮只练错题，原卷估分保留。')+
      paper((x.text?quote(x.text):'')+
        (k==='h'?(api.muted()?transcript(x):button('replay:'+i,'播放听力','exPrimary')):'')+
        '<div class="exQuestion" lang="de"><b>'+pad(i+1)+' · '+esc(x.q)+'</b><div class="exOptions">'+
        x.opts.map((s,j)=>button('answer:'+j,buttons[j]+' · '+block(s),answer===j?'exOn':'',locked)).join('')+'</div></div>'+
        (locked?'<h3>'+(answer===x.key?'答对了':'答案是 '+buttons[x.key])+'</h3>'+tip(esc(x.why))+
          (k==='h'&&!api.muted()?transcript(x):'')+button('nextDrill',at+1<items.length?'下一题':'完成重做','exPrimary'):''))+
      button('exitDrill','返回解析')
  }
  function recommendedCase(){
    if(result&&api.practice)return fromExam(p,result,api.profile?.(),api.unit?.()||0,api.muted())
  }
  function showResult(){
    const r=result
    const bad=(k,i)=>r[k][i]!==p[k][i].key
    const explain=(k,x,i)=>{
      const missed=bad(k,i)
      return detail('<b class="'+(missed?'exWrong':'')+'">'+(missed?'×':'✓')+' '+pad(i+1)+'</b> '+esc(x.q),
        (x.sound?row(button('replay:'+i,'重听','',api.muted()))+transcript(x):x.text?quote(x.text):'')+
        '<p>你的答案　'+esc(choice(x.opts,r[k][i]))+'</p>'+(missed?'<p><b>正确答案　'+esc(x.opts[x.key])+'</b></p>':'')+tip(esc(x.why)))
    }
    const next=recommendedCase()
    const follow=next?'<b>下次只练一项 · '+esc(next.detail)+'</b><p>'+esc(next.hint)+'</p>'+
      row(button('bridge','换新题 · '+esc(next.title),'exPrimary'))+
      tip('按本卷已作答的内容选一项。练习来自分项题库，不占整卷首考。离开前可先回听本次录音。'):''
    const lowest=r.marks.indexOf(Math.min(...r.marks))
    const weak=r.score===100?'所有部分都得到满分。可请同伴复核口语和短文，或换未见过的材料检验迁移。':[
      '先关上原文重听错题，把数字、时间和否定词写下来，再逐行对照。',
      '回到原文，找出每个判断句对应的时间、地点或例外条件。',
      '对照范文，一次只改一个要点。最后检查称呼、署名和语气。',
      '先听同伴，再限时开口回应。抽词卡时练一个完整问句，抽图卡时加上 bitte。'
    ][lowest]
    return heading('AUSWERTUNG  /  '+p.id,'本次估分')+
      '<div class="exBanner"><div>'+tag(r.mode)+'<h3>'+(r.eligible?(r.score>=75?'达到个人分数线':'本次低于 75 分'):'不计入连续目标')+'</h3>连续达标 '+streak(d.history).now+' 套</div><strong>'+esc(r.score)+'<small> / 100</small></strong></div>'+
      (r.eligible?'':tip('限时首考要听完 15 题，听读、表格、短文全部作答，确认完成 11 次口试并独立作答，才记入个人连续目标。'))+
      '<div class="exTrip">'+r.marks.map((n,i)=>'<b>'+esc(n)+' / 15<small>'+title[i]+(i>=2?' · 含自评':'')+'</small></b>').join('')+'</div>'+
      tip('总分按四科原始分合计 × 1.66 后取整。自评结果不能代替正式考试。')+
      paper((follow||'<b>下一次练习</b><p>'+weak+'</p>')+breakdown(r)+
        row((missed().length?button('drill','重做 '+missed().length+' 道听读错题',next?'':'exPrimary'):'')+button('back','返回模考室')))+
      ['h','r'].map((k,j)=>paper('<h3>'+title[j]+' · 错题优先</h3>'+p[k].map((x,i)=>({x,i})).sort((a,b)=>bad(k,b.i)-bad(k,a.i)).map(({x,i})=>explain(k,x,i)).join(''))).join('')+
      paper('<h3>写作</h3>'+quote(p.form[1])+compareForm(r)+quote(p.mail[0])+
        '<p>你的短文 · '+words(r.mail)+' 词</p>'+quote(r.mail||'—')+'<p>参考表达</p>'+quote(p.mail[2])+
        tip([...p.mail[3],'称呼与结尾'].map((t,i)=>t+' '+esc(r.g[i]||0)+' / '+maxes(p)[i]).join('　')))+
      paper('<h3>口语</h3>'+p.s.map((x,i)=>detail(esc((i+1)+' · '+x.name+'　'+(r.g[4+i]||0)+' / '+x.max),
        (x.icon?'<span class="exPic">'+picture(x.icon)+'</span>':'')+quote(x.card)+quote(x.sound.at(-1)[0])+
        (r.notes[i]?quote(r.notes[i]):'')+tip('参考表达')+quote(x.model)+row(button('example:'+i,'重听题目','',api.muted())+button('hearModel:'+i,'听参考回答','',api.muted())+
        (recordings.has(i)?button('listen:'+i,'回听自己','',api.muted()):'')))).join(''))+
      button('back','返回模考室','exPrimary')
  }
  function render(top=true){
    if(disposed)return
    let body
    if(!run)body=drill?reviewMissed():result?showResult():chosen==='warm'?warm():chosen?preflight():home()
    else if(run.paused)body=head()+paper('<h3>已暂停 · '+clock(run.left)+'</h3>'+tip('续做按练习估分，当前答案已保存。')+row(button('resume','继续作答','exPrimary')+button('abandon','放弃作答')))
    else body=head()+({h:hearing,rw:readWrite,ready,s:speaking,grade:graded})[run.stage]()
    wrap.innerHTML='<div class="exWrap">'+(note?'<div role="status" class="exNotice">'+esc(note)+'</div>':'')+body+(pending?dialog():'')+'</div>'
    if(top){
      root.scrollTop=0
      if(panel)panel.scrollTop=0
      else if(wrap.getBoundingClientRect().top<0)wrap.scrollIntoView({block:'start'})
    }
    updateTimer()
  }
  function updateTimer(){
    if(!active())return
    const time=$('time')
    if(time)time.textContent=clock(remaining())
    const status=$('[data-status]')
    if(status)status.textContent=mic?'正在本机录音':api.muted()?'静音练习':intro?'现在听示例':busy?cycle||'正在播放…':run.stage==='s'?'轮到你了':run.heard>=15?'听力播放完毕，可以回看各题':stepAt?'下一题 '+clock(stepAt-Date.now()):'听完后选出答案'
  }
  async function sequence(lines,token){
    for(const entry of lines){
      if(token!==generation||disposed||api.muted())return false
      if(typeof entry==='number'){await wait(entry);continue}
      try{
        if(!await api.speak(...entry))return false
      }catch{return false}
    }
    return token===generation&&!disposed
  }
  async function playLoose(lines,test=false){
    cancel()
    const token=generation
    busy=true
    if(test)sample=false
    note=''
    if(!run&&!result)render(false)
    const ok=await sequence(lines,token)
    if(token!==generation)return
    busy=false
    if(test)sample=ok
    if(!ok)note='播放未完成。请检查设备声音，或开启静音练习。'
    if(!run&&!result)render(false)
    else if(!ok)render(false)
  }
  async function playTask(){
    cancel()
    const token=generation
    const h=run.stage==='h', i=run.i, x=p[run.stage][i], pt=part(i)
    showSub=api.muted()
    if(showSub){markHelp('静音练习');save();render();return}
    const strict=h&&run.strict
    const start=Date.now()
    const announces=[0,6,10].includes(i)
    busy=true
    intro=strict&&announces&&pt<3
    note=''
    render()
    let ok=true
    if(strict&&announces){
      ok=await sequence([[directions[pt-1],0],700,...(demo[pt-1]?.sound??[]),1200],token)
      if(token!==generation)return
      intro=false
      render()
    }
    if(strict&&ok){
      cycle='读题准备…'
      updateTimer()
      ok=await sequence([[numberLine(i),0],6500],token)
      for(let j=1;j<=reps(i)&&ok;j++){
        if(token!==generation)return
        cycle='播放第 '+j+' / '+reps(i)+' 遍'
        updateTimer()
        ok=await sequence(x.sound,token)
        if(token!==generation)return
        if(j<reps(i)&&ok){
          cycle='稍后再听一遍'
          updateTimer()
          await wait(4200)
        }
      }
    }else if(ok)ok=await sequence(x.sound,token)
    if(token!==generation)return
    busy=false
    if(!ok){
      markHelp('音频中断，转练习')
      showSub=true
      note='语音未完整播放。已转自主练习并显示原文。'
    }else if(strict){
      run.heard=i+1
      // Target ~15 minutes of audio, instructions and response windows plus
      // a final check. Slow devices always allow a short time after delivery.
      if(i<14)stepAt=Math.max(start+(pt===1?64000:pt===2?39000:57000)+(announces?15000:0),Date.now()+6500)
    }
    save()
    render(false)
  }
  function start(mode){
    const fresh=!d.seen.includes(chosen)
    const strict=mode==='strict'
    if(strict&&(!sample||api.muted()||!fresh))return
    if(fresh)d.seen.push(chosen)
    p=getPaper(chosen)
    run=d.run={id:p.id,strict,fresh,reason:strict?'':fresh?'自主练习':'复练',h:[],r:[],w:[],mail:'',notes:[],s:[],g:[],heard:0,tab:0,honest:false}
    chosen=null
    enter('h',0,1200)
  }
  function enter(stage,i=0,seconds=0,base=Date.now()){
    cancel()
    note=''
    pending=''
    Object.assign(run,{stage,i,left:seconds*1000,end:base+seconds*1000,paused:false})
    save()
    if(['h','s'].includes(stage))playTask()
    else render()
  }
  function nextOral(answered){
    const i=run.i
    run.s[i]=answered
    cancel()
    if(i===10)enter('grade')
    else if(i===2||i===6)enter('s',i+1,300)
    else{run.i++;save();playTask()}
  }
  function tick(){
    if(!active())return
    if(run.strict&&api.muted()&&['s','h'].includes(run.stage)){
      markHelp('静音练习');cancel();showSub=true;save();render();return
    }
    if(!remaining()){
      if(run.stage==='h'){
        if(run.heard<15)markHelp('听力播放未完成')
        enter('rw',0,2700,run.end)
      }else if(run.stage==='rw')enter('ready')
      else if(run.i<3)enter('s',3,300,run.end)
      else if(run.i<7)enter('s',7,300,run.end)
      else enter('grade')
    }else if(stepAt&&Date.now()>=stepAt&&run.strict&&run.stage==='h'&&run.i<14){
      run.i++
      save()
      playTask()
    }else updateTimer()
  }
  async function microphone(){
    if(mic){stopMic();render(false);return}
    const token=generation, i=run.i
    let stream
    micPending=true
    render(false)
    try{
      stream=await navigator.mediaDevices.getUserMedia({audio:true})
      if(disposed||generation!==token||api.muted()){stream.getTracks().forEach(t=>t.stop());return}
      const record=new MediaRecorder(stream)
      const chunks=[]
      record.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
      const attempt=run
      record.onstop=()=>{
        stream.getTracks().forEach(t=>t.stop())
        if(disposed||!chunks.length||(run!==attempt&&result!==attempt))return
        if(recordings.has(i))URL.revokeObjectURL(recordings.get(i))
        recordings.set(i,URL.createObjectURL(new Blob(chunks,{type:record.mimeType})))
        if(run===attempt&&(run.stage==='grade'||run.i===i))render(false)
      }
      record.start()
      mic=record
    }catch{
      stream?.getTracks().forEach(t=>t.stop())
      if(token===generation)note='浏览器无法录音。可直接开口并在作答后自评。'
    }finally{
      if(token===generation){micPending=false;render(false)}
    }
  }
  function archive(abandon=false){
    cancel()
    const date=new Date().toLocaleDateString('zh-CN')
    const entry={id:run.id,fresh:run.fresh,date,mode:abandon?'已放弃':mode(run),eligible:false}
    if(abandon){revoke();result=null}
    else{
      Object.assign(entry,estimate(p,run),{finishedAt:Date.now()})
      result=d.last[run.id]=Object.assign(run,entry)
      if(run.fresh)d.first[run.id]=result
    }
    d.history.push(entry)
    run=d.run=null
    pending=note=''
    save()
    render()
  }
  function finish(){
    const missing=maxes(p).findIndex((mx,i)=>(i<4?run.mail.trim():run.s[i-4])&&![0,mx/2,mx].includes(run.g[i]))
    if(missing>=0){
      const section=wrap.querySelectorAll('.exRating')[missing]
      section.classList.add('exWarn')
      section.scrollIntoView({block:'center'})
      $('[data-errors]').textContent='尚有自评项未填写，请回到标记处完成。'
      return
    }
    if(run.strict&&!run.honest){
      $('[data-errors]').textContent='请确认独立作答，或选择仅保存练习估分。'
      $('[data-errors]').insertAdjacentHTML('beforeend',button('nonstrict','仅保存练习估分'))
      return
    }
    archive()
  }
  let target=null
  wrap.addEventListener('focusin',event=>{if(event.target.dataset.field)target=event.target})
  wrap.addEventListener('input',event=>{
    if(!run||run.paused)return
    const elem=event.target
    if(elem.hasAttribute('data-honest')){
      run.honest=elem.checked
    }else if(elem.dataset.field){
      const [k,i]=elem.dataset.field.split(':')
      if(k==='mail'){
        run.mail=elem.value
        $('[data-count]').textContent=words(run.mail)+' Wörter'
      }else run[k][+i]=elem.value
    }else return
    save()
  })
  wrap.addEventListener('click',event=>{
    const ctrl=event.target.closest('button[data-ex]')
    if(!ctrl||ctrl.disabled||disposed)return
    event.preventDefault()
    if(active()&&!remaining()){tick();return}
    const [action,a,b,c]=ctrl.dataset.ex.split(':')
    if(pending&&!['cancel','confirm'].includes(action))return
    const i=+a
    switch(action){
      case 'warm': cancel();chosen='warm';note='';render();break
      case 'warmPlay':playLoose(demo[i].sound);break
      case 'bridge':{
        const next=recommendedCase()
        if(next&&!run){cancel();api.practice(next.id)}
        break
      }
      case 'back':cancel();revoke();result=chosen=null;note='';render();break
      case 'test':playLoose(testVoice,true);break
      case 'pick':cancel();note='';chosen=a;render();break
      case 'first':case 'review':{
        cancel()
        const previous=action==='first'?d.first[a]:d.last[a]
        if(!validRun(previous)||!Array.isArray(previous.marks)||previous.id!==a){note='历史详情不可用。';render(false);break}
        result=previous;p=getPaper(a);render();break
      }
      case 'drill':cancel();drill={items:missed(),at:0,correct:0,answer:null};render();break
      case 'answer':{
        if(!drill||drill.answer!=null)break
        const [k,n]=drill.items[drill.at]
        drill.answer=i
        if(p[k][n].key===i)drill.correct++
        render(false);break
      }
      case 'nextDrill':cancel();drill.at++;drill.answer=null;render();break
      case 'exitDrill':cancel();drill=null;render();break
      case 'start':start(a);break
      case 'pause':case 'abandon':case 'help':case 'skip':case 'submit':case 'talk':
        pending=action;render(false);$('.exConfirm button')?.focus();break
      case 'cancel': pending='';render(false);break
      case 'confirm': {
        const act=pending
        pending=''
        if(act==='pause'){pause();render()}
        if(act==='abandon')archive(true)
        if(act==='help'){markHelp('使用辅助');cancel();save();render()}
        if(act==='skip')enter('rw',0,2700)
        if(act==='submit')enter('ready')
        if(act==='talk')enter('grade')
        break
      }
      case 'resume':
        run.paused=false;run.end=Date.now()+run.left
        save()
        if(['s','h'].includes(run.stage))playTask()
        else render()
        break
      case 'play':playTask();break
      case 'sub':showSub=!showSub;render(false);break
      case 'h':
        if(!run.strict||run.heard===15){
          run.i=i;save()
          if(!run.strict)playTask()
          else render(false)
        }
        break
      case 'pickOpt':
        run[a][+b]=+c
        save()
        for(const el of ctrl.parentElement.children)el.setAttribute('aria-pressed',el===ctrl?'true':'false')
        if(a==='h'){
          $('.exNav').children[+b].classList.add('exDone')
          $('.exRow .exTip').textContent='已答 '+count(run.h)+' / 15'
        }
        break
      case 'tab':run.tab=i;save();render();break
      case 'letter':
        if(!target||!wrap.contains(target))target=$('[data-field]')
        target?.focus()
        target?.setRangeText(a,target.selectionStart,target.selectionEnd,'end')
        target?.dispatchEvent(new Event('input',{bubbles:true}))
        break
      case 'oral':enter('s',0,300);break
      case 'spoken':nextOral(!api.muted()||!!run.notes[run.i]?.trim());break
      case 'miss':nextOral(false);break
      case 'mic':microphone();break
      case 'rate':
        run.g[i]=maxes(p)[i]*(+b)/2
        save()
        ctrl.closest('.exRating').classList.remove('exWarn')
        for(const el of ctrl.parentElement.children)el.classList.toggle('exOn',el===ctrl)
        break
      case 'example':playLoose(p.s[i].sound);break
      case 'hearModel':if(result||run?.stage==='grade')playLoose([[p.s[i].model,0]]);break
      case 'replay':playLoose(p.h[i].sound);break
      case 'listen':
        if(api.muted()||!recordings.has(i))return
        cancel()
        fileAudio=new Audio(recordings.get(i))
        fileAudio.play().catch(()=>{note='本机录音无法播放。';render(false)})
        break
      case 'finish':finish();break
      case 'nonstrict':markHelp('未确认独立作答');finish();break
    }
  })
  const timer=setInterval(tick,250)
  render()
  return cleanup
}
