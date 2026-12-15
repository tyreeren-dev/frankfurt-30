import {$,esc,button as b,modal,toast,norm,icon} from './ui.js'
import {words,groups} from './words.js'
import {speak,stop,recorder,endMic} from './sound.js'
import {db,save,mistake} from './store.js'
let i,list,mode,title,back
const clean=()=>{endMic();stop()}
function say(t,v=0,el){if(!db.mute)speak(t,v,1,el).then(ok=>{if(!ok&&el?.isConnected&&!document.querySelector('.playing'))toast('未能播放，试试查看原文。')})}
function cards(){
 clean()
 const w=list[i],term=w.de,listen=!db.mute&&mode!=='recall',prompt=mode==='example'&&w.example?w.example:term,zh=mode==='example'&&w.example?w.translation:w.zh
 const key=mode+'-'+term
 modal(title,'<div class="meta"><span>'+(i+1)+' / '+list.length+'</span>'+b('all','返回清单','tiny')+'</div><div class="card"><p class="hint">'+(listen?'先听再复述，写下听到的德语。':'用德语说出或写下这句。')+'</p>'+(listen?b('hear',icon('play')+'播放德语','sound')+b('slowly','0.75×','tiny'):'<h3>'+esc(zh)+'</h3>')+'<div class="build"><input class="field" lang="de" autocomplete="off" spellcheck="false" id="guess" placeholder="试着写一写">'+b('judge','核对')+'</div><div class="row">'+b('reveal','翻开看答案','light')+(db.mute?'':b('talk',icon('mic')+'跟读录音','tiny'))+'</div><div id="answer"></div><div id="replay"></div></div><p class="hint">可用 ae / oe / ue / ss 代替变音。大小写、标点不计，核对后请留意名词大写。跟读录音仅在本卡保留。</p>',clean)
 const set=(id,fn)=>{const a=$('#inside [data-act='+id+']');if(a)a.onclick=fn}
 set('all',back);set('hear',e=>say(prompt,w.v,e.currentTarget));set('slowly',e=>speak(prompt,w.v,.75,e.currentTarget))
 set('talk',e=>recorder(e.currentTarget,url=>{$('#replay').innerHTML=b('mineAudio','回放我的录音','light');set('mineAudio',()=>speak(url))},toast))
 function reveal(test){
 let correct=test&&norm($('#guess').value)===norm(prompt)
 if(test&&!correct&&mode!=='mistakes')mistake(prompt,zh,w.note||'对照原文，注意词形和语序。',w.v)
 $('#answer').innerHTML='<hr><p>'+(test?(correct?'拼写匹配':'再对照一次'):'参考表达')+'</p><h3 lang="de">'+esc(prompt)+'</h3><p>'+esc(zh)+'</p><p class="hint">'+esc(w.note||w.why||'')+'</p>'+(w.plural?'<p>复数　'+esc(w.plural)+'</p>':'')+(w.forms?'<p>'+esc(w.forms.join(' · '))+'</p>':'')+(w.example&&mode!=='example'?'<div class="script">'+esc(w.example)+'<small>'+esc(w.translation)+'</small>'+(db.mute?'':b('ex',icon('sound')+'听例句','tiny'))+'</div>':'')+'<div class="row">'+b('no','再练一次','light')+b('yes',correct?'记住了，下一条':'自评已掌握')+'</div>'
 set('ex',e=>say(w.example,0,e.currentTarget))
 function next(ok){
 if(mode==='mistakes'){w.pass=ok?w.pass+1:0;w.due=Date.now()+(ok?[1,3,7,14][Math.min(3,w.pass-1)]*86400000:0)}
 else {db.learn[key]=ok?(correct?'matched':'self'):'retry';if(!ok&&!test)mistake(prompt,zh,w.note||'再听一次并跟读。',w.v)}
 save()
 if(!ok&&list.length>1)list.push(w)
 if(++i>=list.length){clean();modal(title,'<h3>这轮练习完成了。</h3><p>听写和自评分开记录。错词可在「复习」中再次挑战。</p>'+b('homeList','返回清单'));set('homeList',back)}
 else cards()
 }
 set('yes',()=>next(true));set('no',()=>next(false))
 }
 set('reveal',()=>reveal(false));set('judge',()=>reveal(true))
 $('#guess').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)reveal(true)}
}
function openCards(a,t,m,fn){if(!a.length)return toast('目前没有待练内容。');list=[...a];i=0;mode=m;title=t;back=fn;cards()}
export function review(){
 const all=[...db.mistakes].sort((a,b)=>a.due-b.due),due=all.filter(w=>w.due<=Date.now())
 modal('复习本','<h3>到期 '+due.length+' 条 · 共 '+all.length+' 条</h3><p class="hint">重做后按 1、3、7、14 天复习。自评没掌握会重新开始。</p>'+(all.length?'<div class="row">'+b('due','开始到期复习')+b('every','全部复习','light')+'</div>':'<div class="card">还没有错题。买票、付款或听写出错时，会把相应表达收在这里。</div>')+all.map(w=>'<div class="card"><b>第 '+w.day+' 天 · '+w.n+' 次失误</b><p>'+esc(w.zh)+'</p><p class="hint">'+esc(w.why)+'</p></div>').join(''),clean)
 if(all.length){$('#inside [data-act=due]').onclick=()=>openCards(due,'到期复习','mistakes',review);$('#inside [data-act=every]').onclick=()=>openCards(all,'复习本','mistakes',review)}
}
export function library(day=1){
 const pack=words.filter(w=>w.day===day)
 const returnHere=()=>library(day)
 modal('德语手册 · 第 '+day+' 天','<div class="row"><select class="field" id="choose">'+Array.from({length:30},(_,i)=>'<option '+(day===i+1?'selected':'')+' value="'+(i+1)+'">第 '+(i+1)+' 天</option>').join('')+'</select>'+b('listen','听写单词')+b('exampleDrill','听例句','light')+b('recall','中译德','light')+'</div><p class="hint">收录 '+words.length+' 张词卡（含派生词）· '+groups.length+' 类专题。今日 '+pack.length+' 张，听写匹配 '+pack.filter(w=>db.learn['listen-'+w.de]==='matched').length+' 张，自评掌握 '+pack.filter(w=>db.learn['listen-'+w.de]==='self').length+' 张。</p><details><summary>专题词汇 · 点击分组练习</summary><div class="task">'+groups.map((w,j)=>b('g'+j,w.zh+' '+w.items.length,'chip')).join('')+'</div></details><div id="moreStudy"></div><hr><input id="find" placeholder="搜索全部德语和中文" class="field wide"><div id="vocab"></div>',clean)
 $('#choose').onchange=e=>library(+e.target.value)
 const fill=arr=>{$('#vocab').innerHTML=arr.map((w,j)=>'<div class="card"><div class="meta"><b>'+esc(w.de)+'</b><span>'+esc(w.zh)+'</span></div><p>'+esc(w.example)+'</p><div class="row"><span class="hint">'+esc(w.translation)+'</span>'+b('listen'+j,db.mute?'练习':icon('sound')+'听词','tiny')+b('example'+j,db.mute?'看词形':icon('play')+'例句','tiny')+'</div><small class="hint">'+esc([w.plural,...(w.forms||[])].filter(Boolean).join(' · '))+'　词表 p.'+w.page+' · Day '+w.day+'</small></div>').join('')
 $('#vocab').onclick=e=>{let el=e.target.closest('button');if(!el)return;let n=+el.dataset.act.match(/\d+/)[0];if(db.mute)openCards([arr[n]],'单词练习','recall',returnHere);else say(el.dataset.act.startsWith('listen')?arr[n].de:arr[n].example,0,el)}}
 fill(pack);$('#find').oninput=e=>{const t=e.target.value.trim().toLowerCase();fill(t?words.filter(w=>(w.de+w.zh+w.example).toLowerCase().includes(t)):pack)}
 for(const k of ['listen','recall','exampleDrill'])$('#inside [data-act='+k+']').onclick=()=>openCards(pack,'今日词卡',k==='exampleDrill'?'example':k,returnHere)
 groups.forEach((g,j)=>$('#inside [data-act=g'+j+']').onclick=()=>openCards(g.items.map(([de,zh])=>({de,zh,note:g.hint})),g.zh,'topic',returnHere))
}
