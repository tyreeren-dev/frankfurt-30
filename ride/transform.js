import {planButton,esc,icon,modal,$} from '../ui.js'
import {db,save} from '../store.js'
import {speak,stop} from '../sound.js'
import {norm} from '../lingua.js'
import {chapters} from './curriculum.js'
import {patterns,unmark} from './patterns.js'
import {lettersBar} from './keypad.js'

const btn=(k,t,cls='tiny')=>'<button type="button" data-build="'+k+'" class="'+cls+'">'+t+'</button>'
const row=x=>'<div class="rLine">'+x+'</div>'
const clip=(s,id)=>'<div class="patternLine"><span lang="de">'+esc(s).replaceAll('[','<mark>').replaceAll(']','</mark>')+'</span>'+
 (db.mute?'':btn(id,icon('sound')+'听'))+'</div>'
const help=x=>'<p class="hint">'+x+'</p>'
export function launch({p,d,back}){
 const t=patterns[d-1],all=p.patterns??={}
 const found=all[d]??={turn:0,results:[]}
 const index=found.turn%2
 const variant=t.changes[index],answer=unmark(variant.line)
 const [page,name,higher]=chapters[t.chapter]
 const heading='<div class="rideMeta"><span>第 '+d+' 天 · 变一句</span></div><h3>'+esc(t.title)+'</h3>'
 const model='<article class="note2">'+help(esc(t.zh))+clip(t.example,'listen')+'</article>'
 const book=help('《德语语法 活学活用》§'+t.chapter+' · '+esc(name)+' · 印刷页 '+page+(higher?'。只学这里用到的说法。':'。'))
 const ask='<p class="changeTask">'+esc(variant.goal)+'</p>'
 let assisted=!!found.hint,checked=false
 modal('换一个条件','<div class="guide2" id="switchLine">'+heading+model+
  '<div class="rideMeta">现在换你</div>'+ask+
  '<label class="draftLabel">先开口，也可以写下来<input autocomplete="off" spellcheck="false" class="field" lang="de" id="changeLine" maxlength="200" placeholder="说完直接对照即可"></label>'+
  lettersBar('changeLine')+'<div class="hint" role="status" id="oneCue">'+(assisted?esc(t.tip):'')+'</div>'+
  row(btn('check','说完了，核对','primary')+btn('cue','给我一个提示'))+
  row(btn('end','先收起来'))+book+'</div>',stop)
 const root=$('#switchLine'),input=$('#changeLine')
 input.value=found.draft||''
 input.oninput=()=>{found.draft=input.value;save()}
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();root.querySelector('[data-build=check]').click()}}
 root.onclick=e=>{
  const b=e.target.closest('button[data-build]')
  if(!b)return
  const k=b.dataset.build
  if(k==='listen'||k==='answer')return speak(k==='answer'?answer:unmark(t.example),0,.96,b)
  if(k==='end')return back('note-'+d)
  if(k==='play')return back('back')
  if(k==='cue'){
   assisted=found.hint=true;save()
   $('#oneCue').textContent=t.tip
  }
  if(k!=='check'||checked)return
  checked=true;stop()
  const line=input.value.trim(),match=line&&norm(line)===norm(answer)
  const mark=match?(assisted?'提示后写出':'独立写出'):line?'对照自己写的句子':'口头自查'
  found.results[index]={assisted,at:Date.now(),mark}
  found.turn++;delete found.draft;delete found.hint;save()
  root.innerHTML=heading+model+'<div class="rideMeta">'+mark+'</div>'+ask+
   (line&&!match?help('你写的是　'+esc(line)):'')+
   '<article class="note2">'+clip(variant.line,'answer')+'<p>'+esc(t.hint)+'</p></article>'+
   help('看标出的部分。如果用了别的说法，只要意思清楚，先保留自己的表达。')+
   row(planButton(p)+btn('play','回到剧情',p.minutes?'light':'primary')+btn('end','看笔记'))+book
  $('#panel').scrollTop=0
  root.querySelector('[data-build=play]').focus({preventScroll:true})
 }
}
