const $=s=>document.querySelector(s)
const body=[
'       #######','     ##HHHHHHH##','    #HhhhHHHHHHH#','   #HhhhHHHHHHHHH#','   #hHHHHHHHHHHHH#','   #HHHH#HHHHHHHHH#','  #HHHHss#HHHssHH#','  #HHHsSSSssSSSsH#','   #HHSSSSSSSSSSs#','  #s#HSSS##SSSS##s#','  #sSHSSS##SSSS##s#','   #sSSSSSSSSSSSSs#','    #HssSrrSSSSrr#','    #HHsSSSSSSSS#','     ##HsssSSss#','      ##bbbssb##','     #mm#bbWWb#m#','    #Mmmb#bWWb#mm#','   #MMmmbb#W#bbmM#','   #MMmmbbW#WbbmM#','   #MmmmbbW#WbbmM#','   #MMmmbbW#WbbmM#','   #MMmmbbW#WbbmM#','   #ss#mbbW#Wbb#s#','   #SS#mmbb#bbm#S#','    ##bmmmmmmmmb#','      #bbb#bbbb#','      #Ppp##Ppp#','      #PPp##PPp#','      #PPp##PPp#','      #PPP##PPP#','      #HHH##HHHH#','      ##### #####']
const palettes=[['#38283b','#614146','#ec982e','#ffcc52','#b55a2d'],['#802e25','#c76036','#168576','#50b79a','#164d53'],['#42353c','#735754','#246296','#488cb1','#233e66'],['#dd8435','#ffbd5b','#b9414b','#f47d59','#7b3548'],['#3c3133','#69483e','#236b65','#5eb592','#1c5450'],['#716574','#aea1a5','#734588','#b383c5','#4d335f']]
function figure(c,x,y,unit,who,t,walk=false,flip=false,portrait=false){
 const [H,h,M,m,b]=palettes[who%6],pal={'#':'#162438',H,h,M,m,b,s:'#d97f56',S:'#ffc58e',r:'#f38c69',W:'#fff6da',P:'#1c3850',p:'#385774'}
 const blink=(Math.round(t/100)+who*5)%46===1
 const step=walk?Math.floor(t/110)%4:0
 c.save();c.translate(Math.round(x),Math.round(y));unit=Math.round(unit);c.scale(flip?-unit:unit,unit)
 if(!portrait){c.fillStyle='#19273f57'; c.beginPath();c.ellipse(0,0,13,2.4,0,0,7);c.fill()}
 c.translate(-11,-33)
 const rect=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 const bob=walk?step%2:Math.floor((Math.sin(t/430+who)+1)*.52)
 if(who===1||who===3){rect(pal['#'],2,6+bob,16,14);rect(H,3,7+bob,14,12);rect(h,3,8+bob,1,10)}
 if(who===0&&!portrait){rect(pal['#'],0,16+bob,9,10);rect('#9b482b',1,17+bob,7,8);rect('#ec7136',1,18+bob,6,5);rect(pal['#'],0,19+bob,6,1);rect('#ffe28a',2,20+bob,2,2)}
 for(let j=0;j<body.length;j++)for(let i=0;i<body[j].length;i++){
 let k=body[j][i];if(k===' ')continue
 if(blink&&(j===9||j===10)&&i>=9&&i<=16&&k==='#')k=j===9?'S':'#'
 let off=j>26?(i<11?-1:1)*[0,2,0,-2][step]:0
 if(j>19&&j<26&&i<=5)off=-off+([0,1,0,-1][step])
 rect(pal[k],i+off,j+(j<26?bob:0),1,1)
 }
 if(who===2){rect('#21365b',3,2+bob,16,4);rect('#eeb849',3,5+bob,16,1);rect('#152b45',7,6+bob,14,1);rect('#f6cb66',12,3+bob,2,2)}
 if(who===1||who===3){rect(h,1,4+bob,3,3);rect('#ffe7a3',3,6+bob,2,2);rect('#a44138',12,13+bob,3,1)}
 if(who===0){rect('#eb6731',6,15+bob,11,2);rect('#ffbb48',6,15+bob,8,1)}
 c.restore()
}
export function face(who){const a=$('.portrait canvas');if(a)figure(a.getContext('2d'),20,71,2,who,0,false,false,true)}
export function world(get,move){
 const canvas=$('#world'),ctx=canvas.getContext('2d'),street=$('#street'),land=$('#land')
 let x=.44, y=.822, flip=false, last=0,scene=-1,rx=1,ry=1,stage=0
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 function resize(){
  let w=street.clientWidth,h=street.clientHeight
  const phone=innerWidth<=700
  let W=Math.max(w,Math.min(h*1.6,phone?w*1.62:w*1.08)),H=Math.max(h,Math.min(W*.54,h*1.17))
  rx=W/w;ry=H/h
  for(let el of [land,canvas])Object.assign(el.style,{width:W+'px',height:H+'px',left:(w-W)/2+'px',top:-(H-h)*.56+'px'})
 }
 new ResizeObserver(resize).observe(street);resize()
 street.addEventListener('pointerup',e=>{if(e.target.closest('button'))return; const cr=canvas.getBoundingClientRect();const u=(e.clientX-cr.x)/cr.width,v=(e.clientY-cr.y)/cr.height;if(v>.6)move(u,v)})
 let held=0;window.addEventListener('keydown',e=>{if($('dialog').open||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){held=e.key==='ArrowRight'?1:-1;e.preventDefault()}})
 window.addEventListener('keyup',()=>held=0);window.addEventListener('blur',()=>held=0)
 function frame(t){
 requestAnimationFrame(frame);const g=get(),dt=Math.min(48,t-last);if(dt<30)return;last=t
 if(scene!==g.scene){scene=g.scene;land.style.backgroundImage='url(art/'+(scene===0?'bahnhof':scene<=4?'city':'town')+'.png)';land.style.backgroundSize=scene?'200% 200%':'100% 100%';land.style.backgroundPosition=scene?((scene-1)%2*100)+'% '+(Math.floor((scene-1)%4/2)*100)+'%':'center'}
 if(held&&!$('dialog').open)move(x+held*.025,y)
 if(innerWidth<=700){let pan=Math.min(1,Math.max(0,(x-.28)/.44));for(let el of [land,canvas])el.style.left=(street.clientWidth-canvas.clientWidth)*(.20+.60*pan)+'px'};let dx=g.x-x,dy=g.y-y,d=Math.hypot(dx,dy*.58)
 if(Math.abs(dx)>.003)flip=dx<0
 let q=reduced?1:Math.min(1,dt*.00052/(d||1));x+=dx*q;y+=dy*q
 ctx.clearRect(0,0,960,540)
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
 people.push([x*960,y*540,3.18*scale,0,tt,d>.002,flip])
 people.sort((a,b)=>a[1]-b[1]).forEach(a=>figure(ctx,...a))
 const a=x*960,b=y*540-118*scale+Math.sin(tt/230)*3
 if(g.done!=='won'){ctx.fillStyle='#112834';ctx.beginPath();ctx.moveTo(a-11,b-11);ctx.lineTo(a+11,b-11);ctx.lineTo(a,b+2);ctx.fill();ctx.fillStyle='#ffd451';ctx.beginPath();ctx.moveTo(a-7,b-9);ctx.lineTo(a+7,b-9);ctx.lineTo(a,b-1);ctx.fill()}
 if(g.done==='won'){for(let i=0;i<52;i++){ctx.fillStyle=['#ffd05e','#fc7956','#69e3bf','#fff6cf'][i%4];ctx.fillRect((i*211+32*Math.sin(tt/500+i))%960,(i*151+tt*.087)%530,4,8)}}
 }
 requestAnimationFrame(frame)
}
