import {esc, icon, ga, money, button as btn} from './ui.js'
import {nums} from './station.js'

const names = { Mainz:'美因茨', Hanau:'哈瑙', Wiesbaden:'威斯巴登' }
const minutes = {16:'sechzehn',24:'vierundzwanzig',32:'zweiunddreißig'}
const change = [500,200,100,50,20,10]
export const guided = g => !g.road && g.day===1 && g.done==='playing' && g.coach!==false
export const warming = g => guided(g) && (g.warm??(g.step?4:0))<4

export function lessonCard(g,info){
 const {city,time,delay,track,old,price,reply}=info.r
 const m=time.slice(-2), place=names[city]
 const order=[['Nach','去'],[city,place],['bitte','请']]
 const when=[['acht Uhr','八点'],[minutes[m],m+' 分']]
 const purchase='Nach '+city+', bitte.'
 if(warming(g))return [
  {title:'先跟 Lea 念一个地名。',sample:city,gloss:place,play:'听地名',next:'记下地点',sign:city},
  {title:'听听几点出发。',sample:'acht Uhr '+minutes[m],pieces:when,play:'听时间',next:'记下时间',sign:time},
  {title:'买票时，先学这一句。',sample:purchase,pieces:order,play:'听示范',next:'试试听留言',sign:'→ '+city},
  {title:'留言里只听这两处就够了。',sample:info.r.msg,gloss:place+' · 早上 '+time,play:'听完整留言',next:g.step?'回到刚才那步':'去售票窗',sign:city+' · '+time}
 ][g.warm||0]
 const late=delay
  ?[['Ich komme','我会到'],[nums[delay]+' Minuten',delay+' 分钟'],['später','晚一些']]
  :[['Ich komme','我会到'],['pünktlich','准时']]
 return [
  null,
  {title:'点亮三个词，告诉他你去哪儿。',sample:purchase,pieces:order,gloss:'麻烦去'+place+'。',next:'说给售票员听'},
  {title:'只买去程，说这两个词组。',sample:'Nur hin, bitte.',pieces:[['Nur hin','只去'],['bitte','请']],gloss:'单程就好，谢谢。',next:'确认单程'},
  {title:'照着亮起的面额付款。',note:money(price)+' · 先付整欧元，再补零钱。'},
  {title:'找出车票上的那班车。',note:city+' · '+time+'　城市和时间都要对上。'},
  {title:'换站台了，跟着新号码走。',sample:'Gleis '+nums[track],note:'nicht '+old+'（原站台）→ sondern '+track+'（新站台）',play:'听新站台'},
  {title:'向站务员问发车时间。',sample:'Wann fährt der Zug ab?',pieces:[['Wann','什么时候'],['fährt der Zug ab?','火车发车？']],gloss:'火车什么时候出发？',next:'问站务员'},
  {title:'给 Lea 回一句话。',sample:reply,pieces:late,gloss:delay?'我会晚到 '+delay+' 分钟。':'我会准时到。',next:'告诉 Lea'},
  {title:'票和站台都确认了，出发吧！',note:city+' · '+place}
 ][g.step]
}
const listen=(id,label,style='sound')=>btn(id,icon('play')+label,style)
const cardWord=(word,gloss)=>'<span lang="de">'+esc(word)+'</span><small>'+esc(gloss)+'</small>'
function soundParts(c,muted){
 return '<div class="examples">'+c.pieces.map(([de,zh],i)=>muted
  ?'<span>'+cardWord(de,zh)+'</span>'
  :btn('hear-'+i,cardWord(de,zh),'exampleWord')).join('')+'</div>'
}
export function introduction(g,c,r,muted){
 const i=g.warm||0
 const title=muted?['先认一个地名。','看看几点出发。','买票时，先学这一句。','在留言里找地名和时间。'][i]:c.title
 const sample=i===0
  ?'<div class="firstPlace">'+icon('train')+cardWord(c.sample,c.gloss)+'</div>'
  :i===3?'<div class="firstPlace">'+icon('ticket')+cardWord(r.city+' · '+r.time,names[r.city])+'</div>':soundParts(c,muted)
 const caption=i===3?'<details class="whole" '+(muted?'open':'')+'><summary>看留言原文</summary><p lang="de">'+esc(r.msg).replace(r.city,'<mark>'+r.city+'</mark>').replace(r.time,'<mark>'+r.time+'</mark>')+'</p></details>':''
 const tip=i===0?(muted?'先认一认站牌上的名字。':'听一遍，跟着念就好。无需录音。'):i===1?(muted?'先看整点，再看分钟。':'先听整点，再听分钟。'):i===2?'Nach '+r.city+', bitte.　麻烦去'+names[r.city]+'。':''
 return '<div class="meta"><span '+(i===1?'data-ga-confirmed="go"':'')+'>'+icon('mail')+(i===1?'已记下 '+r.city:'Lea · 车站跟练')+'　'+(i+1)+'/4</span></div>'+
  '<h2 data-ga-goal '+(!i?'data-ga-copy="subtitle"':'')+'>'+title+'</h2>'+
  '<div class="learnRow">'+sample+'<div class="learnControl">'+(muted?'':listen('hearSample',c.play))+ga('go',(muted&&i===2?'看看留言':c.next)+icon('next')).replace('<button',i?'<button':'<button data-ga-prompt="go"')+'</div></div>'+
  caption+'<div class="learnFoot">'+(i?btn('warmBack','上一步','tiny'):'')+'<span>'+esc(tip)+'</span>'+btn('hard','直接挑战','tiny')+'</div>'
}
export function guidedPanel(g,c,info,muted,task){
 const line=info.de&&g.step!==5?'<div class="clerk"><span><span lang="de">'+esc(info.de)+'</span>　'+esc(info.zh)+'</span>'+(muted?'':listen('play','重听','tiny'))+'</div>':''
 const note=c.note?'<div class="routeNote">'+esc(c.note)+'</div>':''
 let controls=''
 if(c.pieces){
  const n=g.linked||0,ready=n===c.pieces.length
  const parts=c.pieces.map(([de,zh],i)=>ga('link-'+i,cardWord(de,zh),i===n?'chunk lit':i<n?'chunk used':'chunk')).join('')
  controls='<div class="replyGuide"><div class="examples">'+parts+'</div><div class="coachTools">'+
   (muted?'':listen('hearSample','听示范')+btn('practiceMic',icon('mic')+'录音','tiny'))+
   (ready?ga('submit',c.next+icon('next')):'')+'</div></div>'+
   '<div class="sentence">'+(ready?'<b lang="de">'+esc(c.sample)+'</b>　'+esc(c.gloss):'点亮起的词块，跟着念。')+'</div><div id="self"></div>'
 }else if(g.step===8)controls=ga('go','登上列车'+icon('next'))
 else controls=(g.step===5&&!muted?'<div class="coachTools">'+listen('hearSample',c.play)+listen('play','听广播','tiny')+'</div>':'')+task()
 return '<div class="meta"><span>'+icon('ticket')+esc(g.step===7?'给 Lea 留言':info.tag)+'</span><span>跟练 '+(g.step+1)+'/9</span></div>'+
  '<h2 data-ga-goal>'+c.title+'</h2>'+line+note+controls+
  '<div class="err" role="status"></div><div class="learnFoot">'+btn('warmAgain','从地名练起','tiny')+btn('hard','切换挑战','tiny')+'</div>'
}
export function coachCash(g,info,root){
 const due=info.price-g.coins
 const next=due<0?'clear':due===0?'pay':'coin-'+change.find(x=>x<=due)
 root.querySelectorAll('.coins button').forEach(el=>el.classList.toggle('lit',el.dataset.gaAction===next))
 root.querySelector('.routeNote').textContent='票价 '+money(info.price)+'　'+(due>0?'还差 '+money(due):due===0?'刚好，可以付款了。':'多放了，点「收回」再试。')
}
