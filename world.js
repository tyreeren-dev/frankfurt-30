import {availableToChat,speak} from './sound.js'
import {stationBoards} from './ride/boards.js'
import {railway} from './ride/railway.js'
import {chat} from './ride/neighbors.js'
import {toast} from './ui.js'
const $=s=>document.querySelector(s)
const body=[
'       #######','     ##HHHHHHH##','    #HhhhHHHHHHH#','   #HhhhHHHHHHHHH#','   #hHHHHHHHHHHHH#','   #HHHH#HHHHHHHHH#','  #HHHHss#HHHssHH#','  #HHHsSSSssSSSsH#','   #HHSSSSSSSSSSs#','  #s#HSSS##SSSS##s#','  #sSHSSS##SSSS##s#','   #sSSSSSSSSSSSSs#','    #HssSrrSSSSrr#','    #HHsSSSSSSSS#','     ##HsssSSss#','      ##bbbssb##','     #mm#bbWWb#m#','    #Mmmb#bWWb#mm#','   #MMmmbb#W#bbmM#','   #MMmmbbW#WbbmM#','   #MmmmbbW#WbbmM#','   #MMmmbbW#WbbmM#','   #MMmmbbW#WbbmM#','   #ss#mbbW#Wbb#s#','   #SS#mmbb#bbm#S#','    ##bmmmmmmmmb#','      #bbb#bbbb#','      #Ppp##Ppp#','      #PPp##PPp#','      #PPp##PPp#','      #PPP##PPP#','      #HHH##HHHH#','      ##### #####']
const palettes=[['#38283b','#614146','#ec982e','#ffcc52','#b55a2d'],['#802e25','#c76036','#168576','#50b79a','#164d53'],['#42353c','#735754','#246296','#488cb1','#233e66'],['#dd8435','#ffbd5b','#b9414b','#f47d59','#7b3548'],['#3c3133','#69483e','#236b65','#5eb592','#1c5450'],['#716574','#aea1a5','#734588','#b383c5','#4d335f']]
function figure(c,x,y,unit,who,t,walk=false,flip=false,portrait=false,pose='idle',progress=0,prop=''){
 const [H,h,M,m,b]=palettes[who%6],pal={'#':'#162438',H,h,M,m,b,s:'#d97f56',S:'#ffc58e',r:'#f38c69',W:'#fff6da',P:'#1c3850',p:'#385774'}
 const blink=(Math.round(t/100)+who*5)%46===1
 const step=walk?Math.floor(t/110)%4:0
 c.save();c.translate(Math.round(x),Math.round(y));unit=Math.round(unit);c.scale(flip?-unit:unit,unit)
 if(!portrait){c.fillStyle='#19273f57'; c.beginPath();c.ellipse(0,0,13,2.4,0,0,7);c.fill()}
 c.translate(-11,-33)
 const rect=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 const pulse=Math.sin(Math.PI*progress)
 const bob=(walk?step%2:Math.floor((Math.sin(t/430+who)+1)*.52))+(pose==='react'?-Math.round(pulse*2):pose==='fail'?Math.round(pulse*2):pose==='celebrate'?-Math.round(pulse*4):0)
 if(who===1||who===3){rect(pal['#'],2,6+bob,16,14);rect(H,3,7+bob,14,12);rect(h,3,8+bob,1,10)}
 if(who===0&&!portrait){rect(pal['#'],0,16+bob,9,10);rect('#9b482b',1,17+bob,7,8);rect('#ec7136',1,18+bob,6,5);rect(pal['#'],0,19+bob,6,1);rect('#ffe28a',2,20+bob,2,2)}
 for(let j=0;j<body.length;j++)for(let i=0;i<body[j].length;i++){
 let k=body[j][i];if(k===' ')continue
 if(pose==='fail'&&j===10&&i>=9&&i<=16&&k==='#')k='S'
 if(blink&&(j===9||j===10)&&i>=9&&i<=16&&k==='#')k=j===9?'S':'#'
 let off=j>26?(i<11?-1:1)*[0,2,0,-2][step]:0
 if(j>19&&j<26&&i<=5)off=-off+([0,1,0,-1][step])
 rect(pal[k],i+off,j+(j<26?bob:0),1,1)
 }
 if(who===2){rect('#21365b',3,2+bob,16,4);rect('#eeb849',3,5+bob,16,1);rect('#152b45',7,6+bob,14,1);rect('#f6cb66',12,3+bob,2,2)}
 if(who===1||who===3){rect(h,1,4+bob,3,3);rect('#ffe7a3',3,6+bob,2,2);rect('#a44138',12,13+bob,3,1)}
 if(who===0){rect('#eb6731',6,15+bob,11,2);rect('#ffbb48',6,15+bob,8,1)}
 if(!portrait){
  if(bob<0){
   rect(pal['#'],6,26+bob,10,1-bob);rect(pal.P,7,27+bob,3,-bob);rect(pal.P,12,27+bob,3,-bob)
  }
  if(pose==='react'||pose==='celebrate'||pose==='work'&&prop){
   // The raised hand takes a ticket, a message or a shopping bag.
   const ay=18+bob-Math.round((pose==='work'?1:3)*pulse)
   rect(pal['#'],15,ay+2,5,5);rect(m,16,ay+3,3,3)
   rect(pal['#'],17,ay,4,5);rect(pal.S,18,ay+1,2,3)
   if(pose==='celebrate'||pose==='react')rect('#a13d35',12,13+bob,3,1)
   if(prop==='ticket'||prop==='letter'){
    rect(pal['#'],18,ay-3,9,6);rect(prop==='letter'?'#fffbdd':'#ffda71',19,ay-2,7,4)
    rect('#e67536',19,ay-2,7,1);rect('#495269',20,ay,4,1)
   }else if(prop==='bag'){
    rect(pal['#'],19,ay,4,4);rect('#e4ad47',20,ay+1,2,3)
    rect(pal['#'],17,ay+3,8,8);rect('#ecab63',18,ay+4,6,6);rect('#ffebb2',19,ay+5,4,2)
   }else if(prop==='phone'){
    rect(pal['#'],18,ay-4,5,8);rect('#88dae8',19,ay-3,3,5);rect('#fff6d4',20,ay+2,1,1)
   }
  }
  if(pose==='celebrate'||pose==='react'){
   const y=2+bob-Math.round(3*pulse)
   rect('#1b3d48',20,y-2,3,7);rect('#ffdc55',21,y-1,1,3);rect('#ffdc55',21,y+3,1,1)
  }
  if(pose==='fail'){rect('#185b80',18,9+bob,2,4);rect('#8ee9ff',18,10+bob,1,2)}
 }
 c.restore()
 return bob
}
export function face(who,a=$('.portrait canvas')){if(a){
 const c=a.getContext('2d')
 if(a.width<84){a.width=a.height=84}
 const s=a.width/42
 c.setTransform(s,0,0,s,0,0);c.clearRect(0,0,42,42)
 figure(c,20,71,2,who,0,false,false,true)
 }}
export function world(get,move){
 const canvas=$('#world'),ctx=canvas.getContext('2d'),street=$('#street'),land=$('#land')
 let x=.44, y=.822, flip=false, last=0,scene=-1,zone=1,pxRatio=1
 const ending=railway(figure)
 const boards=stationBoards(street,canvas,ctx)
 const watchDock=new MutationObserver(boards.refresh)
 watchDock.observe($('#dock'),{childList:true})
 boards.refresh()
 const camera={width:960,height:540,left:0,top:0}
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let reduced=motion.matches
 motion.addEventListener('change',e=>{
  reduced=e.matches
  const now=performance.now()
  if(signal)signal=now>=signal.end?null:{...signal,at:now,end:reduced?Infinity:now+350}
  frame(now,true)
 })
 let smallTalk=null
 let revision=0,signal=null,sample={actors:[]},speechSeq=0,speakingUntil=0
 window.__GA_LIFE__=()=>sample
 // Positions are in CSS pixels, matching the live canvas. The height and shoe
 // contact come from the pixel-art rows drawn in figure(), at the current zoom.
 window.__GA_ART_STAGE__=()=>{
  const r=canvas.getBoundingClientRect()
  const subjects=sample.actors.map(a=>{
   const sy=r.height/sample.height,sx=r.width/sample.width
   const cx=a.x*sx+r.left,top=a.y*sy+r.top,u=a.height*sy/33,bottom=top+a.height*sy
   const sole=bottom+u*(body.length-33),x=cx+u*(a.facing?-3:3)
   return {id:a.id,kind:'actor',layer:canvas,root:{x:cx,y:bottom},height:a.height*sy,
    contact:{point:{x,y:sole},surface:{x,y:r.top+(sample.top+a.ground*sample.fieldHeight/540)*sy}},
    bounds:{x:cx-u*10,y:top,width:20*u,height:a.height*sy},
    face:{x:cx-u*6,y:top+u*(5+a.bob),width:12*u,height:10*u}}
  })
  for(const target of street.querySelectorAll('button[data-act]')){
   const box=target.getBoundingClientRect()
   if(box.width>0)subjects.push({id:target.dataset.act,kind:'target',layer:target,bounds:box})
  }
  return {scene:'Frankfurt-'+scene,subjects}
 }
 const bubble=document.createElement('div')
 bubble.className='wordBubble';bubble.hidden=true
 bubble.setAttribute('aria-hidden','true')
 bubble.innerHTML='<canvas width="42" height="42"></canvas><span lang="de" data-ga-life-line></span>'
 street.append(bubble)
 function say(actor,who,line,at=performance.now()){
  if(!line||$('dialog').open)return
  speakingUntil=at+1800
  Object.assign(bubble.dataset,{gaLifeSpeech:'line'+(++speechSeq),speaker:actor,kind:'bark'})
  const c=bubble.querySelector('canvas')
  c.getContext('2d').clearRect(0,0,42,42);face(who,c)
  bubble.querySelector('span').textContent=line
 }
 const replies=['Alles klar!','Danke!','Gern!','Gut!','Vielen Dank!','Prima!']
 function reaction(id,mode,item=''){
  const now=performance.now()
  const g=get()
  signal={id,rev:++revision,mode,item,at:now,end:reduced?Infinity:now+(mode==='celebrate'||mode==='fail'?1440:685)}
  if(mode==='celebrate'||mode==='fail')say('partner',scene===3?1:g.person??2,mode==='fail'?'Oh, schade!':!scene?'Gute Fahrt!':replies[(g.day-1)%replies.length],now)
 }
 // A full frame may have just painted when a button is tapped. Paint the
 // final pose once per input, after the story and any result have both updated.
 let paintPending=false
 function paintReaction(){
  if(paintPending)return
  paintPending=true
  queueMicrotask(()=>{
   paintPending=false
   boards.refresh()
   if(canvas.isConnected&&canvas.clientWidth&&canvas.clientHeight)frame(performance.now(),true)
  })
 }
 document.addEventListener('characteraction',e=>{
  if(get().road)street.classList.add('cameraOn')
  smallTalk=null
  const id=String(e.detail)
  if(/^(go|clip|slow|mic|myVoice|hearModel)/.test(id))reaction(id,'react','phone')
  else if(id.startsWith('pick-')||id.startsWith('match-')||id.startsWith('coin-'))reaction(id,'work','bag')
  else if(id.startsWith('tile-')||id==='submit'||id.startsWith('choose-'))reaction(id,'work',get().day===1?'ticket':'letter')
  else reaction(id,'react')
  paintReaction()
 })
 document.addEventListener('characterresult',e=>{
  const {outcome,item}=e.detail
  reaction(signal?.id||'answer',outcome,item)
  paintReaction()
 })
 function positionBubble(now){
  const actor=sample.actors.find(a=>a.id===bubble.dataset.speaker)
  if(!actor||now>speakingUntil||$('dialog').open||!get().road){bubble.hidden=true;return}
  const xx=actor.x+canvas.offsetLeft,yy=actor.y+canvas.offsetTop
  if(xx<11||xx>street.clientWidth-11||yy<100){bubble.hidden=true;return}
  bubble.hidden=false
  const half=bubble.offsetWidth/2
  const right=zone<1||street.clientWidth<innerWidth*.75?Math.min(street.clientWidth,$('#dock').getBoundingClientRect().left-street.getBoundingClientRect().left-8):street.clientWidth
  const center=Math.max(half+6,Math.min(right-half-6,xx))
  if(Math.abs(xx-center)>half-15){bubble.hidden=true;return}
  bubble.style.left=center+'px';bubble.style.top=(yy-8)+'px'
  bubble.style.setProperty('--tail',(xx-center)+'px')
  const bbox=bubble.getBoundingClientRect()
  const overlaps=[...street.querySelectorAll('#spots button')].some(b=>{
   const r=b.getBoundingClientRect();return r.left<bbox.right+3&&r.right>bbox.left-3&&r.top<bbox.bottom+3&&r.bottom+6>bbox.top
  })
  if(overlaps)bubble.hidden=true
 }
 function resize(){
  let w=street.clientWidth,h=street.clientHeight
  zone=(parseFloat(getComputedStyle(street).getPropertyValue('--walk'))||100)/100
  const phone=innerWidth<=700||w<innerWidth*.75
  let W=Math.max(w,Math.min(h*1.6,phone?w*1.62:w*1.08)),H=Math.max(h,Math.min(W*.54,h*1.17))
  if(zone<1)W=w
  pxRatio=H*960/(W*540)
  const ratio=Math.min(window.devicePixelRatio||1,Math.max(1,2500/w))
  const cw=Math.ceil(w*ratio),ch=Math.ceil(h*ratio)
  if(canvas.width!==cw||canvas.height!==ch){
   canvas.width=cw;canvas.height=ch
   ctx.imageSmoothingEnabled=false
  }
  Object.assign(camera,{width:W,height:H,left:(w-W)/2,top:-(H-h)*.56})
  Object.assign(land.style,{width:W+'px',height:H+'px',left:camera.left+'px',top:camera.top+'px'})
  // Assigning a canvas size clears its pixels. Paint again before the browser
  // presents this frame, including when the controls change height on phones.
  frame(performance.now(),true)
 }
 new ResizeObserver(resize).observe(street);window.addEventListener('resize',resize)
 street.addEventListener('pointerup',e=>{if(e.target.closest('button')||boards.select(e))return; const cr=canvas.getBoundingClientRect();const u=(e.clientX-cr.x-camera.left)/camera.width,v=(e.clientY-cr.y-camera.top)/camera.height
  const near=sample.actors.find(a=>a.role==='npc'&&Math.abs(a.x-e.clientX+cr.x)<a.height*.44&&Math.abs(a.y+a.height/2-e.clientY+cr.y)<a.height*.6)
  if(near&&get().road){
   if(!availableToChat())return
   const g=get(),line=chat[g.day-1]
   const reply=smallTalk?.scene===g&&smallTalk.until>performance.now()
   const text=reply?line.reply:line.de
   smallTalk=reply?null:{scene:g,until:performance.now()+15000}
   reaction('greet','react')
   say(reply?'traveller':near.id,reply?0:near.who,text)
   speak(text,reply?0:line.v)
   toast(text+'　'+(reply?line.meaning:line.zh+' 再点路人看一种回答。'))
   return
  }
  if(v>.6&&u<zone&&get().done==='playing')move(u/zone,v)
 })
 let held=0;window.addEventListener('keydown',e=>{if($('dialog').open||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){held=e.key==='ArrowRight'?1:-1;e.preventDefault()}})
 window.addEventListener('keyup',()=>held=0);window.addEventListener('blur',()=>held=0)
 function frame(t,immediate=false){
 if(!immediate)requestAnimationFrame(frame)
 const g=get(),dt=immediate?0:Math.min(48,t-last)
 if(!immediate){
  // A study page can stay open for minutes. Avoid repainting the city
  // underneath it. Keep direct reactions and resizing synchronous.
  if($('dialog').open){bubble.hidden=true;return}
  if(t-last<(reduced?100:30))return
  last=t
 }
 if(scene!==g.scene){scene=g.scene;speakingUntil=0;signal=null;land.style.backgroundImage='url(art/'+(scene===0?'bahnhof':scene<=4?'city':'town')+'.png)';land.style.backgroundSize=scene?'200% 200%':'100% 100%';land.style.backgroundPosition=scene?((scene-1)%2*100)+'% '+(Math.floor((scene-1)%4/2)*100)+'%':'center'}
 if(g.road&&g.day===1&&g.done!=='playing'){
  sample=ending(canvas,ctx,g,t,zone,reduced,revision,signal?.id)
  positionBubble(t);return
 }
 if(!immediate&&held&&!$('dialog').open)move(x+held*.025,y)
 let dx=g.x-x,dy=g.y-y,d=Math.hypot(dx,dy*.58)
 if(Math.abs(dx)>.003)flip=dx<0
 let q=reduced?1:Math.min(1,dt*.00052/(d||1));x+=dx*q;y+=dy*q
 if(innerWidth<=700||street.clientWidth<innerWidth*.75){
  const pan=Math.min(1,Math.max(0,(x-.28)/.44))
  camera.left=(street.clientWidth-camera.width)*(.20+.60*pan)
  land.style.left=camera.left+'px'
 }
 const w=camera.width,h=camera.height
 const scalex=canvas.width/canvas.clientWidth,scaley=canvas.height/canvas.clientHeight
 ctx.setTransform(1,0,0,1,0,0)
 ctx.clearRect(0,0,canvas.width,canvas.height)
 ctx.setTransform(w*scalex/960,0,0,h*scaley/540,camera.left*scalex,camera.top*scaley)
 const tt=reduced?500:t
 for(let i=0;i<34;i++){ctx.fillStyle='#fff5cb'+(i%2?'9a':'d2');ctx.fillRect((i*183+tt*.009)%960,(i*17+10*Math.sin(i+tt*.001))%410,1+i%3,1+i%3)}
 if(!scene){
 ctx.save();ctx.beginPath();ctx.rect(88,245,80,74);ctx.clip();figure(ctx,127,347,2.36,2,tt);ctx.restore()
 for(const u of [495,522]){let r=ctx.createRadialGradient(u,324,0,u,324,17);r.addColorStop(0,'#fffaafdd');r.addColorStop(1,'#ffce5700');ctx.fillStyle=r;ctx.fillRect(u-17,307,34,34)}
 }
 const scale=innerWidth<=700?1.24:1
 let people=[]
 if(scene!==3){
 if(![1,6,7].includes(scene))for(let i=0;i<2;i++){
 let u=((tt*.036+180+i*450)%1160)-90
 people.push([i?960-u:u,390+i*22,2.03*scale,3+i,tt,true,!!i])}
 people.push([scene===1?238:695,399,2.53*scale,g.person??2,tt,false,x<.7])
 }else people.push([718,396,2.51*scale,1,tt,false,true])
 people.push([x*960,y*540,3.18*scale,0,tt,!reduced&&d>.002,flip])
 const live=signal&&t<signal.end&&g.road&&!$('dialog').open
 const phase=live?(reduced?.5:Math.min(1,Math.max(0,(t-signal.at)/(signal.end-signal.at)))):0
 const actors=[]
 people.sort((a,b)=>a[1]-b[1]).forEach(([px,py,size,who,clock,walking,facing])=>{
  const user=who===0,partner=!walking&&!user,responding=live&&(user||partner)
  const pose=responding?user?signal.mode:signal.mode==='celebrate'?'celebrate':signal.mode==='fail'?'fail':signal.mode==='work'?'react':'work':walking?'walk':'idle'
  const item=responding&&user?signal.item:responding&&pose==='work'?'letter':''
  if(!walking||user)px*=zone
  ctx.save()
  ctx.translate(px,0);ctx.scale(pxRatio,1)
  const bob=figure(ctx,0,py,size,who,clock,walking,facing,false,pose,phase,item)
  ctx.restore()
  const height=Math.round(size)*33*h/540
  actors.push({id:user?'traveller':partner?'partner':'local-'+who,who,bob,ground:py,facing,role:user?'player':'npc',x:px*w/960+camera.left,y:py*h/540-height+camera.top,height,state:pose,revision:responding?signal.rev:revision,action:responding?signal.id:''})
 })
 if(g.road)boards.paint(g,zone,t,reduced)
 sample={actors,width:canvas.clientWidth,height:canvas.clientHeight,fieldHeight:h,top:camera.top,depth:{mode:'layered',origin:{x:w*.5,y:h*.8},across:{x:w*.6,y:h*.8},away:{x:w*.5,y:h*.71},raised:{x:w*.5,y:h*.63}}}
 positionBubble(t)
 const a=x*960*zone,b=y*540-118*scale+Math.sin(tt/230)*3
 if(g.done!=='won'){ctx.fillStyle='#112834';ctx.beginPath();ctx.moveTo(a-11,b-11);ctx.lineTo(a+11,b-11);ctx.lineTo(a,b+2);ctx.fill();ctx.fillStyle='#ffd451';ctx.beginPath();ctx.moveTo(a-7,b-9);ctx.lineTo(a+7,b-9);ctx.lineTo(a,b-1);ctx.fill()}
 if(g.done==='won'){for(let i=0;i<52;i++){ctx.fillStyle=['#ffd05e','#fc7956','#69e3bf','#fff6cf'][i%4];ctx.fillRect((i*211+32*Math.sin(tt/500+i))%960,(i*151+tt*.087)%530,4,8)}}
 }
 resize()
 requestAnimationFrame(frame)
}
