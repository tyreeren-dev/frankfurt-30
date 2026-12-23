import {modal,button as b,ga,icon,esc,norm,shuffle,$,close,toast,money} from './ui.js'
import {episodes} from './episodes.js'
import {db,save} from './store.js'
import {speak,stop} from './sound.js'
import {coverage} from './coverage.js'
import {mountExam} from './exam/exam.js'
const meaning=[
['你好，你是谁？','你坐在哪里？'],['早上好！想要点什么？','带走还是在这里吃？'],['你今天去购物吗？','需要一个袋子吗？'],['我是 Keller 女士。您好！','您明天可以来。'],['欢迎！您有什么问题吗？','两间房，您喜欢吗？'],['我要做什么？','桌子往哪放？'],['你好，你也住在这儿吗？','你喜欢蛋糕吗？'],['您好！能帮您做什么？','您带护照了吗？'],['您想寄什么？','包裹有多重？'],['您好，有什么能为您效劳的？','能告诉我您的号码吗？'],['您在找什么吗？','您看到博物馆了吗？'],['早上好，Sommer 诊所。','疼多久了？'],['您需要什么？','还要个袋子吗？'],['您好，需要帮忙吗？','一起还是分开付？'],['我能帮您吗？','这件夹克合身吗？'],['有空吗？','能开一下窗吗？'],['我可以为您做什么？','那谁做您的工作呢？'],['您想学哪门语言？','您觉得这课怎么样？'],['您好，您在找谁？','明天谁来接他？'],['我的狗不见了！','这是我的狗吗？'],['今天去跑步吗？','你明天还来吗？'],['你能来真好！','你还要一块蛋糕吗？'],['买两张电影票吗？','你想坐哪里？'],['发生了什么事？','这是您的包吗？'],['我们今天去科隆。','行李箱带了吗？'],['晚上好！预订了吗？','还需要什么吗？'],['我能做点什么吗？','旅行怎么样？'],['请介绍一下自己。','您会哪些语言？'],['今晚干什么？','你现在喜欢法兰克福吗？']]
const node=(id,label,x,y,yes)=>'<button data-act="'+id+'" class="'+(yes?'active':'')+'" style="left:'+x+'%;top:'+y+'%">'+label+'</button>'
const fmt=n=>String(n).padStart(2,'0')
function objective(g,z){
 const ix=g.seed%2,ans=z.targets[ix],de=z.lines[ix]
 const {tip,task:title}=z
 const key=ans[0],value=ans.slice(1)
 const core={de,title,tip,x:.53,v:z.v,who:z.who,tag:z.title+' · 听指令行动',zh:'要点　'+ans.replace(/^[>#@]/,'').replaceAll('+',ans.includes('↑')?' · ':' → ')}
 if(key==='€')return {...core,type:'pay',price:+value,zh:'共 '+money(+value)+'。',tip:'先拿整欧元，再补欧分。100 Cent 是 1 Euro。'}
 const confirm=ga('check',key==='@'?'设定提醒':key==='#'?'确认号码':key==='>'?'走完了':'核对清单')
 const clear=ga('reset','重来','tiny')
 if(key==='@'){
 const t=g.minutes??480,h=Math.floor(t/60),m=t%60
 return {...core,custom:'<div class="picker">'+ga('h0','−','light')+'<b>'+fmt(h)+'</b>'+ga('h1','+','light')+' 时 '+ga('m0','−','light')+'<b>'+fmt(m)+'</b>'+ga('m1','+','light')+' 分 '+confirm+'</div>',tip:'halb 是距下个整点还有半小时。Viertel nach 是过一刻，vor 是差一刻。留意上午和下午。',respond:id=>{if(id==='check')return fmt(h)+':'+fmt(m)===value||'时针和分针还没对齐。再听一遍。';const add=({h0:-60,h1:60,m0:-15,m1:15})[id];if(add)g.minutes=(t+add+1440)%1440}}
 }
 if(key==='#'){
 const s=g.num||''
 return {...core,custom:'<div class="picker"><b>'+s.padEnd(value.length,'_')+'</b>'+[1,2,3,4,5,6,7,8,9,0].map(n=>ga('digit-'+n,n,'chip')).join('')+ga('delete','⌫','tiny')+confirm+'</div>',tip:'分清需要记录的是哪个数字。逐位报出的数要保留 0。',respond:id=>{if(id==='check')return s===value||'号码不对。检查数字顺序，必要时慢放。';if(id==='delete')g.num=s.slice(0,-1);if(id.startsWith('digit-')&&s.length<value.length)g.num=s+id.slice(-1)}}
 }
 const ordered=key==='>',required=(ordered?value:ans).split('+'),picked=g.picked||[]
 const pool=shuffle([...new Set([...z.targets.flatMap(q=>q.replace('>','').split('+')),...z.other.split('+')].filter(Boolean))],g.seed)
 const streets=pool.includes('↑')
 const draw=streets?'<div class="streetmap">'+[...Array(15)].map((_,i)=>'<i class="'+(i===12+picked.reduce((n,u)=>n+({'↑':-5,'←':-1,'→':1}[u]),0)?'here':'')+'"></i>').join('')+'</div>':''
 return {...core,custom:'<div class="tray">'+draw+'<div><div class="row">'+(ordered?'路线':'清单')+'　'+required.map((_,i)=>'<span class="slot">'+esc(picked[i]||'＋')+'</span>').join('')+clear+'</div><div class="task">'+pool.map((w,i)=>ga('pick-'+i,w,'chip '+(picked.includes(w)?'selected':''))).join('')+confirm+'</div></div></div>',respond:id=>{
 if(id==='reset')g.picked=[]
 if(id==='check')return picked.length===required.length&&required.every((w,i)=>ordered?picked[i]===w:picked.includes(w))||(ordered?'顺序不对，留意 zuerst、dann 和 zuletzt。':'清单里多了或少了东西，留意否定词。')
 if(id.startsWith('pick-')){const w=pool[+id.split('-')[1]];if(picked.includes(w))g.picked=picked.filter(e=>w!==e);else if(picked.length<required.length)g.picked=[...picked,w];else toast('先取出一个，再放入新的。')}
 }}
}
export function lesson(g){
 const z=episodes[g.day-2],who=z.who,name=z.name,k=meaning[g.day-2],v=z.v
 const office=z.scene===1,spot=office?25:73
 const roles={who,name,v,tag:z.title+' · '+name,person:who,location:z.title,place:z.place,scene:z.scene,reward:z.reward,length:5,end:z.end,time:(z.scene===8?'19':z.scene===6?'12':z.scene===3?'17':'09')+':'+fmt(5+g.step*5)}
 const common={tip:z.tip,x:office?.34:.60}
 const focus=coverage.filter(w=>w.day===z.day)
 const c=focus[(g.seed>>>1)%focus.length]||coverage[(g.seed>>>1)%coverage.length]
 const spots=node('talkNpc',name,spot,48,g.step===0)+node('side','街坊委托',office?73:22,42,false)
 const steps=[
 {de:z.ask,zh:k[0],title:z.goal,go:'走近交谈',x:.44},
 {...common,de:z.ask,zh:k[0],title:z.zh,answer:z.answer},
 objective(g,z),
 {...common,de:z.ask2,zh:k[1],title:'回应对方　'+z.zh2,answer:z.answer2},
 {name:'Kim',who:0,tag:'今天的随身笔记 · '+c.category,title:'复述或写下这句　'+c.zh,de:c.de,zh:c.zh,v:0,answer:c.de,tip:c.note,x:.42}]
 return {...roles,spots,...steps[g.step]}
}
export function calendar(start){
 const entries=['在中央车站赶车',...episodes.map(z=>z.title)]
 modal('我的 30 天 · Frankfurt','<div class="meta">已收集 '+Object.keys(db.done).length+' / 30 枚纪念章　·　'+Object.keys(db.stamps).length+' 份街坊委托</div><p class="hint">点选任意一天，原来的进度会保留。每天都有当天的词卡和考点。通关后可重玩，遇见不同的委托或指令。</p><div class="dates">'+entries.map((name,i)=>'<button data-day="'+(i+1)+'" class="'+(db.game.day===i+1?'today ':'')+(db.done[i+1]?'earned':'')+'"><small>TAG '+fmt(i+1)+(db.done[i+1]?'　✓':db.runs?.[i+1]?'　↻':'')+'</small>'+name+'</button>').join('')+'</div>')
 document.querySelectorAll('[data-day]').forEach(el=>el.onclick=()=>{const day=+el.dataset.day;if(day===db.game.day)return close();start(day,undefined,true)})
}
export function exam(){
 let dispose
 modal('Start Deutsch 1 · 成人模拟考','',()=>{dispose?.();stop();$('#panel').classList.remove('full')})
 $('#panel').classList.add('full')
 dispose=mountExam($('#inside'),{get:()=>db.exam,save:p=>{db.exam=p;save()},speak,stop,muted:()=>db.mute,close,
  profile:()=>db.progress2,unit:()=>Math.floor((db.game.day-1)/5),
  practice:db.game.road?id=>document.dispatchEvent(new CustomEvent('rideopen',{detail:id})):null
 })
}
export function extra(id,el,g,info,advance,render){
 if(id==='talkNpc'){if(!g.step)return advance();if(info.de&&!db.mute)speak(info.de,info.v);else toast(info.de||info.title)}
 if(id!=='side')return
 const deck=coverage.filter(w=>w.day===g.day&&!['语法','概念'].includes(w.category))
 const w=deck[(g.seed>>>3)%deck.length]||coverage[g.day]
 modal('街坊委托 · '+w.name,'<div class="card"><h3>'+esc(w.zh)+'</h3><p>'+esc(w.note)+'</p><p class="hint">帮邻居把这句话留在德语便签上。核对通过可获得当天的街坊印记。</p><div class="build"><input class="field" id="memo" placeholder="写一条德语便签">'+b('drop','投递')+'</div><div id="result"></div></div>'+b('clue','看参考写法','light')+(db.mute?'':b('hearMemo',icon('sound')+'听示范','tiny')),stop)
 $('[data-act=drop]').onclick=()=>{if(norm($('#memo').value)===norm(w.de)){db.stamps[g.day]=true;save();close();toast('委托完成，拿到了街坊印记！')}else $('#result').textContent='跟这张便签的写法有差异。可以听示范或看参考写法。'}
 $('[data-act=clue]').onclick=()=>$('#result').textContent=w.de
 const play=$('[data-act=hearMemo]');if(play)play.onclick=()=>speak(w.de,0,1,play)
}
