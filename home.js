import {sceneImage} from './ride/scenery.js'
import {objects,favors,locations} from './furnishing.js'
import {db,save,mistake} from './store.js'
import {speak,stop,chime} from './sound.js'
import {modal,esc,icon,$,norm} from './ui.js'
const patterns=[
'...gg.... .ggg..gg. ..gggGGg. ...gGgg.. gg.gg.... ggggg.GG. ...gGgg.. ..rrrrr.. ..rooor.. ...ror... ...rrr...',
'...ooo... ..oyyyo.. ..oywyo.. .oywwwyo. .yyyyyyy. ....o.... ....o.... ....r.... ...rrr... ..ooooo..',
'......... ....rrr.. ...rrrrr. ..rwwwrr. ..rrrrrr. .bbbbbb.. bbwwwbbb. .bbbbbbb. ..yyyyyyy ..ywwwwwy ..yyyyyyy',
'......... ..r...r.. .rrr.rrr. ..rrrrr.. .rwwwwwr. .rwwkwwr. .rwwkkwr. .rwwwwwr. ..rrrrr.. ..r...r..',
'......... ooooooooo owwwwwwwo owbbbbwwo owbybbbwo owbbbgwwo owbggggwo owgggggwo owwwwwwwo ooooooooo',
'......... ...r...p. ..ryr.pyp ...r.r.p. .yyyryrg. .yoy.rgg. .gygggg.. ...ggg... ..bbbbb.. ..bwwwb.. ...bbb...',
'......... .....k... ....k.... ...k..... ..k...... ooooooooo obbbbbboo okkwkkoyy okkwkkorr ooooooooo',
'......... .....o..o .....oooo .....oyoo o....okok .o...oooo .o.oooow. ..ooooww. ..orroow. ..oooooo.',
'......... ......... .ggggggg. .ggggggg. .gGggGgg. .gGggGgg. GGGGGGGGG GgggggggG GGGGGGGGG .k.....k.',
'......... ......kk. ..kk...k. ...rr.rr. ...r.rr.. .kkrr.rkk k..krrk.k k..k..k.k .kk....kk',
'......... kkkkkkkkk kbbbbbbbk kbwwbbbbk kbwwbbbbk kbbbbbbbk kkkkkkkkk ....k.... ...kkk... .wwwwwww.',
'......... ..k...k.. ...k.k... ooooooooo obbbbbbko obwbbbbyo obwbbbboo obbbbbbko ooooooooo .k.....k.'
]
const colors={o:'#e79948',r:'#bd4637',w:'#fff4d3',g:'#60af5d',G:'#136453',k:'#153445',b:'#478bb0',p:'#d16689',y:'#ffda58'}
function pixel(i){
 const path=patterns[i].split(' ').map((r,y)=>[...r].map((c,x)=>c==='.'?'':'<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+colors[c]+'"/>').join('')).join('')
 return '<svg viewBox="0 0 9 11" shape-rendering="crispEdges" aria-hidden="true">'+path+'</svg>'
}
const btn=(a,t,c='light')=>'<button class="'+c+'" data-room="'+a+'">'+t+'</button>'
export function home(){
 const room=db.room??={items:{},solved:[]}
 let selected=0,reveal=false,note='',learn=false
 let mission=room.solved.length
 function show(){
 const points=Object.keys(db.done).length*2+Object.keys(db.stamps).length+room.solved.length-Object.keys(room.items).reduce((a,k)=>a+objects[k][3],0)
 const target=favors[mission],owned=Object.hasOwn(room.items,selected),obj=objects[selected]
 const items=Object.keys(room.items).filter(k=>room.items[k]!==-1)
 const layer=locations.map(([l],i)=>'<div>'+items.filter(k=>room.items[k]===i).map(k=>btn('s'+k,pixel(+k),'piece')).join('')+'<span>'+l+'</span></div>').join('')
 sceneImage(1)
 const body='<div class="meta"><span>家居券 × '+points+'</span><span>布置委托 '+room.solved.length+' / '+favors.length+'</span></div><div class="flat">'+layer+'</div>'+
 (target?'<div class="row">'+(db.mute?'':btn('hear',icon('play')+'听 Lea 的布置委托','sound'))+btn('show',reveal?'收起':'提示','tiny')+btn('check','请她来看看','primary')+'</div>'+((reveal||db.mute)?'<div class="script">'+esc(target[0])+(reveal?'<small>'+esc(target[1])+'</small>':'')+'</div>':''):'<div class="ticket">Willkommen zu Hause! 六次委托全部完成。你可以继续自由布置。</div>')+
 '<p class="hint">每天通关获得 2 张券，每份街坊委托再得 1 张。点下方物品，再选摆放位置。收起物品会保留所有权。</p><div class="pieces">'+objects.map(([de,zh,t,cost],i)=>btn('s'+i,pixel(i)+'<span>'+de+'</span><small>'+zh+' · '+(Object.hasOwn(room.items,i)?'已有':cost+' 券')+'</small>',selected===i?'chosen':'')).join('')+'</div><div class="card"><div class="row"><b>'+obj[0]+'</b>'+(db.mute?'':btn('say',icon('sound')+'听一听','tiny'))+'</div>'+
 (owned?'<div class="row">'+locations.map((l,i)=>btn('put'+i,l[0],room.items[selected]===i?'primary':'light')).join('')+btn('store','收起','tiny')+'</div>':'<div class="row">'+btn('buy',selected===7?'领养 · 4 券':'带回家 · '+obj[3]+' 券','primary')+btn('learn','去店里怎么说？','tiny')+'</div>')+(learn?'<p>'+obj[2]+' '+(db.mute?'':btn('how',icon('sound'),'tiny'))+'</p>':'')+'<p class="hint" role="status">'+esc(note)+'</p></div>'
 modal('我的家 · Nordend',body,stop)
 $('#inside').onclick=e=>{
 const a=e.target.closest('[data-room]')?.dataset.room
 if(!a)return
 if(a==='hear'||a==='say'||a==='how')return speak(a==='hear'?target[0]:a==='say'?obj[0]:obj[2],0,1,e.target.closest('button'))
 note='';learn=false
 if(/^s\d+$/.test(a)){selected=+a.slice(1)}
 if(a==='learn')learn=true
 if(a==='show')reveal=!reveal
 if(a==='buy'&&!owned){if(points>=obj[3]){room.items[selected]=-1;note='已带回家。点方位词摆放。';chime()}else note='家居券不够。完成日程或街坊委托获取更多。'}
 if(a==='store')room.items[selected]=-1
 if(a.startsWith('put')&&owned)room.items[selected]=+a.slice(-1)
 if(a==='check'&&target){
 if(target[2].every(([i,x])=>room.items[i]===x)){room.solved.push(mission++);reveal=false;chime();note='Lea 很喜欢。获得 1 张家居券。'}
 else{note='还没摆对。看看是不是缺少物品，或者左右放反了。';mistake(target[0],target[1],'links 左，rechts 右，in der Mitte 在中间。');chime(false);reveal=true}
 }
 save();show()
 if(a.startsWith('s')&&a!=='show'||a==='buy'||a==='learn')$('#inside .card').scrollIntoView({block:'nearest'})
 }
 }
 show()
}
