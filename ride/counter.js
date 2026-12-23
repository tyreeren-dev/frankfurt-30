import {objectTile} from './items.js'

// Horizontal shelves share the station's pointer and keyboard controls.
// Keep the input surface above the actors and below the timetable / bag.
const clamp=(v,l,h)=>Math.min(h,Math.max(l,v))
const navy='#16283a',cream='#fff3c9',gold='#ffcf62'
export function shelfGeometry(width,height,zone,count,day){
 if(!count||width<=0||height<=0)return []
 const available=Math.floor(width*zone),compact=available<510
 const labels=day===26
 const stacked=labels&&available<593
 const cols=stacked?3:count
 const span=Math.floor(Math.min((available-(compact?16:40))/cols,labels?138:126))
 const w=Math.max(44,span-(compact?5:9))
 const h=stacked?44:Math.round(clamp((height-115)*.37,46,labels?81:109))
 const y0=Math.round(Math.max(69,height*.345-(stacked?49:h/2)))
 return Array.from({length:count},(_,i)=>({
  x:Math.round((available-span*cols)/2+span*(i%cols)+(span-w)/2),
  y:y0+Math.floor(i/cols)*(h+9),w,h
 }))
}
function money(ctx,n,x,y,w,h,box,caption){
 const r=Math.round(Math.min(w*.46,h*.44,39)),k=+n>=100
 const amber=n>=50
 const edge=k?'#b5c8d1':amber?'#da9130':'#c67c49'
 const middle=k?'#ffda72':amber?'#ffce57':'#f5b785'
 const disk=(size,col)=>{
  ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2);ctx.fillStyle=col;ctx.fill()
 }
 if(n===500){
  const gap=Math.floor(r*.72)
  box(navy,x-r,y-gap,r*2,gap*2)
  box('#8ebfa1',x-r+2,y-gap+2,r*2-4,gap*2-4)
  box('#e7f6cb',x-r+4,y-gap+4,r*2-8,gap*2-8)
  box('#75b1a5',x-r+6,y-gap+6,3,gap*2-12)
 }else{
  disk(r,navy);disk(r-2,edge);disk(r*(k?.69:.81),middle)
  ctx.strokeStyle=cream;ctx.lineWidth=1.5;ctx.beginPath()
  ctx.arc(x,y,r-4,3.5,5.4);ctx.stroke()
 }
 caption(k?String(n/100)+' €':String(n)+' c',x,y+1,Math.max(13,Math.round(r*.66)),navy,2*r-8)
}
export function paintShelf(ctx,g,controls,areas,over,pressed,now,reduced,pairs=[]){
 const box=(col,x,y,w,h)=>{ctx.fillStyle=col;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 const caption=(text,x,y,size,color,w)=>{
  ctx.font='bold '+size+'px system-ui, sans-serif'
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color
  ctx.fillText(text,Math.round(x),Math.round(y),w)
 }
 const plain=g.day===26
 const {picked=[],cash=[]}=g.state
 ctx.imageSmoothingEnabled=false
 for(const y of new Set(areas.map(x=>x.y))){
  const row=areas.filter(a=>a.y===y),first=row[0],last=row.at(-1)
  if(!first)continue
  const x=first.x-6,len=last.x+last.w+6-x
  const board=y+first.h
  // A shallow cabinet with bevelled edges. A route uses platform blue.
  box('#18243ca8',x+4,y+4,len,first.h+7)
  box(navy,x,y-3,len,first.h+10)
  box(plain?'#456881':'#a75f38',x+2,y-1,len-4,first.h+6)
  box(plain?'#abd5dc':'#e6984a',x+2,y-1,len-4,2)
  box(plain?'#80c4dd':'#ffcf7a',x+1,board,len-2,3)
  for(const v of [x+5,x+len-8])box(navy,v,board+3,3,2)
 }
 areas.forEach(({x,y,w,h},i)=>{
  const pair=pairs[i],dog=pair&&g.day===21
  const b=controls[i],word=pair?pair[0]:b.dataset.object,price=b.dataset.value
  const focus=over===i||!pair&&b.matches(':focus-visible')
  const center=x+Math.floor(w*.5),order=pair?Number(pair.every(z=>picked.includes(z))):price?cash.filter(c=>c===Number(price)).length:picked.indexOf(word)+1
  const shift=pressed?.i===i&&!reduced?2:0
  const border=focus?gold:order?'#bbfadc':'#293342'
  const fill=order?'#1d6e60':focus?'#365569':plain?'#16395b':dog?'#9fd8bd':'#293944'
  box(border,x-1,y,w+2,h)
  box(fill,x+1,y+2,w-2,h-4)
  box('#ffffff1a',x+2,y+2,w-4,2)
  const tag=!pair&&!!word&&!plain&&w>=76&&h>=77&&!['↑','←','→'].includes(word)
  if(plain){
   caption(word,center,y+h*.5+shift,Math.min(19,Math.floor(h*.38)),cream,w-9)
   box(order?'#8cf5db':gold,x+3,y+h-7,w-6,3)
  }else if(price){
   money(ctx,Number(price),center,y+Math.round(h/2)+shift,w,h,box,caption)
  }else{
   const max=Math.min(w-6,tag?h-29:h-4,76)
   const pixels=Math.max(24,Math.floor(max*(dog&&pair[1]==='klein'?.64:1)/4)*4)
   const bottom=y+h-(tag?24:2)
   const lift=!reduced&&focus?2+Math.round(Math.sin(now/180)):0
   if(dog){
    box('#549b50',x+2,y+h-11,w-4,9)
    for(let v=5;v<w-2;v+=8)box('#73b45e',x+v,y+h-13,2,8)
   }
   box('#08193366',center-pixels*.36,bottom-4,pixels*.72,3)
   ctx.drawImage(objectTile(word,g.day),center-pixels/2,bottom-pixels+shift-lift,pixels,pixels)
   if(pair&&!dog){
    const n=Math.min(34,Math.round(w*.36))
    box(navy,x+1,bottom-21,n,21)
    box(cream,x+2,bottom-20,n-2,19)
    caption(pair[1],x+1+n/2,bottom-10,15,navy,n-4)
   }
   if(tag)caption(word,center,y+h-13,16,cream,w-7)
  }
  if(order>0){
   const size=plain?17:w>=75?23:18
   const left=x+w-size+1,top=y-3
   box(navy,left-1,top-1,size+2,size+2);box(gold,left,top,size,size)
   caption(pair?'✓':String(order),left+size/2,top+size/2+1,size-4,navy,size-3)
  }
 })
}
