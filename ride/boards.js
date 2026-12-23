import {shelfGeometry,paintShelf} from './counter.js'

// Hanging station signs are another way to make the same decision as the
// accessible tickets in the dialogue. Real painted bounds drive hit testing.
const limit=(v,min,max)=>Math.max(min,Math.min(max,v))
export function signGeometry(width,height,zone,count){
 if(!count||width<1||height<1)return []
 const extent=width*zone
 const small=extent<500
 const h=Math.round(limit(height*.125,44,68))
 const gap=limit(extent*.031,9,30)
 const span=Math.min((extent-gap*2)/count,small?167:233)
 const w=Math.round(Math.min(span-gap,small?153:195))
 const center=extent/2
 const y=Math.round(Math.max(71,height*.365-h*.5))
 return Array.from({length:count},(_,i)=>({
  x:Math.round(center+(i-(count-1)/2)*span-w*.5),y,w,h
 }))
}
export function stationBoards(street,canvas,ctx){
 let shelf=false,pairs=[]
 let signs=[],over=-1,pressed=null,controls=[],ready=false,previous
 const locate=e=>{
  if(!signs.length)return -1
  const r=canvas.getBoundingClientRect()
  const u=e.clientX-r.left,v=e.clientY-r.top
  return signs.findIndex(({x,y,w,h})=>u>=x-2&&u<=x+w+2&&v>=y-2&&v<=y+h+4)
 }
 function refresh(){
  const tickets=document.querySelector('#dock.ride :is(.rTickets,.merch,.coinList)')
  controls=tickets?[...tickets.querySelectorAll('button:is([data-sign],[data-object],[data-value])')]:[]
  shelf=!!controls.length&&controls[0].dataset.sign===undefined
  pairs=tickets?.dataset.matches?JSON.parse(tickets.dataset.matches):[]
  const active=!!controls.length
  street.classList.toggle('twoRows',!!tickets&&controls.some(k=>k.dataset.object==='Siegburg'))
  if(previous!==tickets){
   pressed=null;over=-1;signs=[];previous=tickets
   street.classList.remove('bySign')
  }
  if(active!==ready){
   ready=active
   street.classList.toggle('stationReady',active)
  }
 }
 street.addEventListener('pointermove',e=>{
  const i=locate(e)
  if(i===over)return
  over=i;street.classList.toggle('bySign',i>=0)
 })
 const leave=()=>{over=-1;pressed=null;street.classList.remove('bySign')}
 street.addEventListener('pointercancel',leave)
 street.addEventListener('pointerleave',leave)
 street.addEventListener('pointerdown',e=>{
  if(e.target!==canvas||!e.isPrimary||e.button!==0){pressed=null;return}
  const i=locate(e)
  pressed=i<0?null:{i,source:controls[i],x:e.clientX,y:e.clientY}
 })
 function select(e){
  if(!pressed)return false
  const {i,source,x,y}=pressed
  pressed=null
  if(i===locate(e)&&controls[i]===source&&source?.isConnected&&
     Math.hypot(e.clientX-x,e.clientY-y)<19&&!document.querySelector('#panel').open){
   if(pairs[i])previous.dispatchEvent(new CustomEvent('takeBoth',{detail:i}))
   else source.click()
  }
  return true
 }
 function paint(g,zone,now,reduced){
  if(!ready)return
  const layout=shelf?shelfGeometry:signGeometry
  signs=layout(canvas.clientWidth,canvas.clientHeight,zone,pairs.length||controls.length,g.day)
  ctx.save()
  ctx.setTransform(canvas.width/canvas.clientWidth,0,0,canvas.height/canvas.clientHeight,0,0)
  if(shelf){
   paintShelf(ctx,g,controls,signs,over,pressed,now,reduced,pairs)
   ctx.restore()
   return
  }
  const box=(color,x,y,w,h)=>{ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
  const navy='#10273a'
  signs.forEach(({x,y,w,h},i)=>{
   const label=controls[i].dataset.sign
   const wrong=g.state?.chosenIndex===i&&g.state?.tries>0
   const chosen=over===i||controls[i].matches(':focus-visible')
   const wide=w>=112
   const s=wide?2:1
   const rim=wrong?'#fd9b6b':chosen?'#fff3be':'#ffca58'
   const ink=wrong?'#6a2d22':chosen?'#116362':'#17385f'
   const b=pressed?.i===i?y+2:y
   // Two thin rods hang from the glass roof. The metal frame and lamp
   // keep the text distinct from the clock and moving travellers behind it.
   for(const at of [x+w*.18,x+w*.82]){
    box('#102b3cda',at-2,0,4,b+1)
    box('#acbda8',at,0,1,b-3)
    box(navy,at-6,b-4,12,5)
    box('#697e7f',at-3,b-4,6,2)
   }
   box('#12232c72',x+4,b+5,w,h)
   box(navy,x+2,b,w-4,h)
   box(navy,x,b+2,w,h-4)
   box('#436071',x+3,b+2,w-6,h-5)
   box(ink,x+5,b+4,w-10,h-10)
   box(rim,x+5,b+h-7,w-10,3)
   box(chosen?'#ffffff':'#63828e',x+5,b+3,w-10,1)
   const a=x+(wide?13:6)
   if(wide){
    const z=b+h/2-2
    // A luminous travel arrow, with a short glint moving towards the tip.
    for(let k=-3;k<=3;k++)box(rim,a+8-Math.abs(k)*s,z+k*s-1,3*s,s)
    box(rim,a,z-2,9,4)
    if(!reduced&&!wrong)box('#fff7d1',a+((now/95)|0)%10,z-2,2,4)
   }
   const offset=wide?12:0
   const text=label
   const size=Math.round(limit(Math.min(h*.39,(w-15-offset*2)/(text.length*.54)),14,25))
   ctx.font='bold '+size+'px system-ui, sans-serif'
   ctx.fillStyle='#fffdfa'
   ctx.textAlign='center';ctx.textBaseline='middle'
   ctx.fillText(text,x+w/2+offset,b+h/2-1,w-14-offset*2)
   if(wrong){
    box('#8b251e',x+w-17,b-4,18,18)
    for(let k=-4;k<=4;k++){
     box('#fff9d8',x+w-9+k,b+4+k,3,3)
     box('#fff9d8',x+w-9+k,b+4-k,3,3)
    }
   }
  })
  ctx.restore()
 }
 return {refresh,paint,select}
}
