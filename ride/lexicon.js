import {core,blocks,goals,activeList,deck,dueWords,dailyCards,trace,record,quiz,inSentence,spelling,starter,kind,way} from './catalog.js'
import {lookup} from './lookup.js'
import {plans} from './curriculum.js'
import {groups} from '../words.js'
import {db,save} from '../store.js'
import {planButton,esc,icon,$,modal,toast} from '../ui.js'
import {speak,stop,chime} from '../sound.js'
import {norm,conjugation} from '../lingua.js'
import {lettersBar} from './keypad.js'

const b=(k,t,c='light')=>'<button data-lex="'+k+'" class="'+c+'">'+t+'</button>'
const row=t=>'<div class="rLine">'+t+'</div>'
const small=t=>'<p class="hint">'+t+'</p>'
const bar=(n,l)=>'<progress value="'+n+'" max="'+l+'" aria-label="接触过 '+n+' 项，共 '+l+' 项"></progress>'
const result={right:'独立匹配',known:'自认熟悉',help:'提示后完成',turn:'看过答案',miss:'稍后再试'}
const tail=w=>w.plural?'复数　'+esc(w.plural):w.present?'现在时　'+esc(conjugation(w)):w.note?esc(w.note):''
const int=n=>String(n).padStart(2,'0')
export function launch({d,p,back,mode:initial}){
 let topic=plans[d-1].topic
 let mode='mix',cat='focus',i=0,cards=[],z,turn=0,q,outcomes=[]
 const stage=(name,text,onClick)=>{
  modal(name,'<div id="lex" class="guide2">'+text+'</div>',()=>{turn++;stop()})
  const root=$('#lex')
  root.onclick=e=>{const el=e.target.closest('button[data-lex]');if(!el||!root.contains(el))return;e.stopPropagation();onClick(el.dataset.lex,el)}
 }
 const options=()=>({focus:deck(d),daily:core.filter(w=>w.day===d),production:activeList.flat(),words:core,topics:blocks[topic],skills:goals.filter(w=>w.day===d),goals,due:dueWords(p)})
 const names={mix:'今天的词汇',focus:'今日日常用语',daily:'今日词卡',production:'先会说写',words:'所有基础词',topics:'专题',skills:'今天的考点',goals:'所有考点',due:'到期的卡'}
 const canUse=w=>mode==='blank'?!!w.active:mode!=='sentence'||w.example
 function listing(k){
  if(k==='mix')return dailyCards(p,d)
  const list=options()[k].filter(canUse)
  const any=k==='due'||mode!=='mix'
  const needs=w=>!p.vocab[w.id]||p.vocab[w.id].due<=Date.now()
  const held=w=>p.vocab[w.id]&&p.vocab[w.id].due<=Date.now()
  const missing=w=>mode==='blank'?!p.vocab[w.id]?.applied:mode==='write'?!p.vocab[w.id]?.active:mode==='hear'?!p.vocab[w.id]?.ear:mode==='read'?!p.vocab[w.id]?.read:mode==='sentence'&&p.vocab[w.id]?.mode!=='sentence'
  if(k==='due')return list
  return any?[...list.filter(missing),...list.filter(w=>!missing(w))].sort((a,b)=>Number(missing(b))-Number(missing(a))||(p.vocab[a.id]?.last||0)-(p.vocab[b.id]?.last||0)):
    list.filter(needs).sort((a,b)=>Number(!!held(b))-Number(!!held(a)))
 }
 function desk(){
  const t=trace(core,p),f=trace(activeList.flat(),p),agenda=dueWords(p),l=options()
  const line=k=>{
   const list=l[k],n=listing(k).length,done=trace(list,p).seen
   return '<div class="lexDeck"><div><b>'+esc(names[k])+'</b> <small>见过 '+done+' / '+list.length+'</small>'+bar(done,list.length)+'</div>'+
    (n?b('run:'+k,'练 '+Math.min(5,n)+' 张',k==='focus'?'primary':'light'):'<span class="hint">'+(mode==='sentence'?'切换练法':'暂无新卡')+'</span>')+'</div>'
  }
  const chosen=(a,c)=>a===c?'selected':''
  stage('口袋练习 · 第 '+int(d)+' 天',
   '<div class="rideMeta"><span>自动跳过已练过的卡</span></div><h3>先练 5 张，随时能回来</h3>'+
   small('默认先辨认意思。连续认出两张不同的卡，或剧情里已经能自己表达，就试着写常用词。熟词可以跳过，错词本轮不重出。')+
   (agenda.length?row(b('run:due','到期 '+agenda.length+' 张 · 从这里开始','primary')):'')+
   line('focus')+row(b('scan','词汇快检 · 只挑没想起的词','light'))+
   '<details><summary>换练法 · '+({mix:'按需混合',write:'回想拼写',read:'看懂德语',hear:'听懂意思',sentence:'听例句',blank:'补全句子'})[mode]+'</summary>'+
   row([['mix','按需混合'],['write','回想拼写'],['read','看懂德语'],['hear','听懂意思'],['sentence','听例句'],['blank','补全句子']].map(([k,label])=>b('mode:'+k,label,'light '+chosen(k,mode))).join(''))+
   small('补全句子练 330 个优先词。词典形写对后，自动模式下次复习会给新句子。指定练法优先出没做过的卡。静音时听力会自动改为认读。')+'</details>'+
   '<div class="note2"><b>词汇进展</b><p>基础词见过 '+t.seen+' / '+t.n+'　·　听懂过 '+t.heard+'</p>'+
   '<p>优先词独立写过 '+f.written+' / '+f.n+'　·　隔日正确 '+f.stable+'　·　独立补过句子 '+f.applied+'</p>'+small('选出 330 张优先说写的卡是课程安排。能写出词，还要在对话里把它用出来。')+'</div>'+
   line('daily')+line('skills')+'<h3>专题听辨</h3><label class="chooseTopic">选一组 <select class="field" id="lexGroup">'+groups.map((g,i)=>'<option value="'+i+'" '+(i===topic?'selected':'')+'>'+esc(g.zh)+'</option>').join('')+'</select></label>'+line('topics')+
   '<details><summary>全范围查漏</summary>'+line('production')+line('words')+line('goals')+
   small('基础词 685 张，13 个专题共 205 项，考点 311 项。基础词与专题有交叉。此处只统计口袋练习，完整手册原有记录单独保存。')+'</details>'+
   row(b('note','随身笔记','tiny')+b('library','完整手册','tiny')+b('rev','剧情复习','tiny')),
   (id)=>{
    const [key,param]=id.split(':')
    if(key==='mode'){mode=param;return desk()}
    if(key==='run')return start(param)
    if(key==='scan')return back('scan-'+d)
    if(key==='note')return back('note-'+d)
    if(key==='library')return back('library')
    if(key==='rev')return back('review')
   })
  $('#lexGroup').value=String(topic)
  $('#lexGroup').onchange=e=>{topic=+e.target.value;const pos=$('#panel').scrollTop;desk();$('#panel').scrollTop=pos}
 }
 function start(key){
  cat=key;i=0;cards=listing(key).slice(0,5);outcomes=[]
  if(!cards.length)return desk()
  present()
 }
 function present(){
  const w=cards[i]
  if(!w)return finish()
  const seed=(Math.floor(Math.random()*100000)+i)|0
  q=quiz(w,mode,p,db.mute,seed)
  z={turn:0,heard:false,aid:false,line:'',done:false}
  const state=z
  const headline=q.use?'空白处怎么说？只写缺的部分。':q.isChoice?(q.sound?q.ex?'听完整句，选这句话的意思。':'听德语，选对应的意思。':'读德语，选对应的意思。'):'先说，再写出德语。'
  const prompt=q.sound?row(b('listen',icon('play')+(q.ex?'听例句':'听德语'),'sound')+b('slow','慢放','tiny')+b('script','看原文','tiny')):''
  const u=q.use
  const question=u?'<article class="note2 fillCard"><div class="lexQ" lang="de">'+esc(u.before)+'<span aria-label="填空">____</span>'+esc(u.after)+'</div><p>'+esc(u.zh)+'</p>'+small(u.hint)+'</article>':q.sound?'':q.isChoice?'<div class="lexQ" lang="de">'+esc(w.de)+'</div>':'<div class="lexQ">'+esc(w.zh)+'</div>'+small(w.type==='word'?(/^(der|die|das) /.test(w.de)?'名词带冠词，用词典形式。':w.de==='anfangen'?'请写可分动词原形。':w.de==='beginnen'?'这次用 b 开头的动词。':w.present?'写动词原形。':'写词典中的词形。'):'按本卡原句核对，其他说法可看答案自查。')
  stage(names[cat]+' · '+(i+1)+' / '+cards.length,
   '<div class="rideMeta"><span>'+esc(way[q.mode])+' · '+esc(kind(w))+'</span></div><h3>'+headline+'</h3>'+prompt+question+
   '<div id="lexHelp" aria-live="polite"></div><div id="lexWork">'+(q.isChoice?'<div class="lexOptions">'+q.choices.map((m,j)=>b('pick:'+j,'<b>'+'ABC'[j]+'</b>'+esc(q.ex?m.translation:m.zh),'light')).join('')+'</div>':
    row('<input type="text" class="field" autocomplete="off" lang="de" spellcheck="false" maxlength="240" id="lexLine" aria-label="本卡德语" placeholder="可用 ae · oe · ue · ss">'+b('check','核对','primary'))+
    lettersBar('lexLine')+row((u?b('lemma','看词典形','tiny'):'')+b('starter','首字母','tiny')+(db.mute?'':b('hint',icon('sound')+'听提示','tiny'))))+
    row(b('flip','翻开看看','tiny')+b('skip','这个熟了，先跳过','tiny'))+'</div>'+
   '<div id="lexNote" role="status"></div>'+row(b('exit','先收起来','tiny')),
   (id,el)=>{
    if(id==='exit')return desk()
    if(id==='next'&&z.done){i++;return present()}
    if(id==='line'&&u)return speak(u.line,0,.98,el)
    if(id==='audio'||id==='example')return speak(id==='example'?w.example:w.de,0,1,el)
    if(id==='listen'||id==='slow'){
     if(id==='slow')z.aid=true
     const seq=++state.turn
     speak(q.query,0,id==='slow'?.78:1,el).then(ok=>{
      if(z!==state||state.done||seq!==state.turn||!el.isConnected)return
      if(ok)state.heard=true
      else if(!document.querySelector('.playing'))hint(q.query)
     })
     return
    }
    if(z.done)return
    if(id==='lemma'&&u)return hint(w.de+' · '+w.zh)
    if(id==='starter')return hint(starter(u?{de:u.fill}:w))
    if(id==='script')return hint(q.query)
    if(id==='hint'){z.aid=true;return speak(u?u.line:w.de,0,.86,el)}
    if(id==='skip')return grade('known')
    if(id==='flip')return grade('turn')
    if(id.startsWith('pick:')){
     const choice=q.choices[+id.split(':')[1]]
     if(q.sound&&!z.heard&&!z.aid)return $('#lexHelp').textContent='先听完整，再决定。也可以看原文。'
     if(choice!==w)z.pair=q.ex?choice.example:choice.de
     return grade(choice===w?z.aid?'help':'right':'miss')
    }
    if(id==='check'){
     z.line=$('#lexLine').value.trim()
     if(!z.line)return $('#lexHelp').textContent='先试试，或直接翻开看看。'
     return grade((u?inSentence(q,z.line):spelling(w,z.line))?z.aid?'help':'right':'miss')
    }
   })
  if($('#lexLine'))$('#lexLine').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('#lex [data-lex=check]').click()}}
  if(q.sound)$('#lex [data-lex=listen]').click()
 }
 function hint(label){
  z.aid=true;$('#lexHelp').textContent=label
 }
 function grade(out){
  if(z.done)return
  z.done=true;stop()
  const w=cards[i],r=record(w,p,q.mode,out)
  outcomes.push({w,out})
  save()
  $('#lexHelp').textContent=''
  const u=q.use
  const reason=u?(out==='miss'?'你写了 '+esc(z.line)+'。规则只匹配这一句的参考用法。':u.fill==='Sie'&&z.line.trim()==='sie'?'敬称 Sie 始终大写。':''):z.line&&out==='miss'&&norm(w.de).replace(/^(der|die|das) /,'')===norm(z.line).replace(/^(der|die|das) /,'')?'词本身对了，注意开头的冠词。':z.pair?'你选的意思对应 '+esc(z.pair)+'。':z.line&&out==='miss'?'你的写法是 '+esc(z.line)+'，请对照本卡用词。':''
  if(out==='known'){i++;present();return}
  const src=w.type==='goal'?'目标说明':'词表'
  $('#lexWork').innerHTML='<article class="note2"><b>'+result[out]+'</b>　'+small(reason)+
   '<div class="lexSolution" lang="de">'+esc(w.de)+(db.mute?'':b('audio',icon('sound')+'听','tiny'))+'</div><p>'+esc(w.zh)+'</p>'+
   (u?'<p lang="de" class="heardClue">'+esc(u.before)+'<mark>'+esc(u.fill)+'</mark>'+esc(u.after)+(db.mute?'':b('line',icon('sound')+'听整句','tiny'))+'</p>':w.example?'<p lang="de">'+esc(w.example)+(db.mute?'':b('example',icon('sound')+'听例句','tiny'))+'</p>'+small(esc(w.translation)):'')+
   (tail(w)?small(tail(w)):'')+(w.type==='word'&&lookup(w.de)?small(esc(lookup(w.de))):'')+small('歌德 '+src+' p.'+w.page+'　·　'+(r.level>=3?'隔日正确':out==='right'?'换天再试':'本轮不重出'))+'</article>'+
   row(b('next',i===cards.length-1?'本轮结果':'下一张'+icon('next'),'primary'))
  const go=$('#lex [data-lex=next]');go.focus({preventScroll:true});go.scrollIntoView({block:'nearest'})
 }
 function finish(){
  const n=outcomes.filter(o=>o.out==='right').length,a=outcomes.filter(o=>o.out==='known').length
  stage('这一小轮结束了','<h3>独立匹配 '+n+'　·　先跳过 '+a+'</h3>'+
   small('自认熟悉的词以后会抽查。需要帮助的卡约 6 小时后再练。')+
   outcomes.map(({w,out})=>'<div class="vWord"><b lang="de">'+esc(w.de)+'</b><span>'+result[out]+'</span></div>').join('')+
   row(planButton(p)+b('game','接着玩',p.minutes?'light':'primary')+b('desk','看其他练习')+(cat!=='mix'&&listing(cat).length&&mode==='mix'?b('more','再练一小轮','tiny'):'')),
   id=>id==='game'?back('back'):id==='more'?start(cat):desk())
 }
 if(initial==='due'||initial==='focus'||initial==='mix')start(initial)
 else desk()
}
